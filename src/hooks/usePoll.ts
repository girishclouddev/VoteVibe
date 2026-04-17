import { useState, useEffect, useCallback } from 'react';
import {
  collection,
  query,
  where,
  onSnapshot,
  setDoc,
  getDoc,
  doc,
  serverTimestamp,
} from 'firebase/firestore';
import FingerprintJS from '@fingerprintjs/fingerprintjs';
import { db, auth } from '../firebase';
import type { Poll, VoteCounts, OptionId } from '../types';

const POLL_ID = 'gujarat-poll-2024';

const HARDCODED_POLL: Poll = {
  id: POLL_ID,
  title: 'BJP, Congress કે AAP – તમે તમારો કિંમતી મત કોને આપશો?',
  description: 'ગુજરાત ના આણંદ તાલુકા/જિલ્લા પંચાયત માટે તમારો મત આપો!',
  options: ['bjp', 'congress', 'aap'],
};

const INITIAL_COUNTS: VoteCounts = { bjp: 0, congress: 0, aap: 0 };
const STORAGE_KEY = '_poll_vid';
const FETCH_TIMEOUT_MS = 5000;

// ─── Layer 1: Hardware fingerprint ───────────────────────────────────────────
/**
 * Reads device characteristics from the OS/GPU, NOT the browser.
 * Chrome and Edge on the same Windows/Mac machine return the SAME values for:
 *   - GPU renderer string (from WebGL ANGLE/DirectX/Metal)
 *   - Screen width, height, colorDepth
 *   - navigator.platform  (Win32, MacIntel, Linux …)
 *   - Timezone
 *   - CPU core count & device RAM
 *
 * This makes it the most reliable cross-browser same-device identifier
 * available without a backend.
 */
function hardwareFingerprint(): string {
  try {
    // GPU renderer — identical across browsers on the same device
    let gpu = '';
    try {
      const canvas = document.createElement('canvas');
      const gl =
        (canvas.getContext('webgl') ||
          canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
      if (gl) {
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        if (ext) {
          gpu = (gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) as string) ?? '';
        }
      }
    } catch { /* WebGL blocked */ }

    const mem =
      (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 0;

    const raw = [
      gpu,                                               // e.g. "ANGLE (NVIDIA GeForce RTX 3060 …)"
      `${screen.width}x${screen.height}x${screen.colorDepth}`,
      navigator.platform,                                // "Win32" / "MacIntel" / "Linux x86_64"
      Intl.DateTimeFormat().resolvedOptions().timeZone,  // "Asia/Kolkata"
      navigator.hardwareConcurrency ?? 0,                // CPU cores
      mem,                                               // RAM in GB
    ].join('||');

    // djb2 hash → compact base-36 string
    let h = 5381;
    for (let i = 0; i < raw.length; i++) {
      h = Math.imul(h, 33) ^ raw.charCodeAt(i);
    }
    const hash = (h >>> 0).toString(36); // unsigned 32-bit → base36
    return `hw_${hash}`;
  } catch {
    return '';
  }
}

// ─── Layer 2: Public IP ───────────────────────────────────────────────────────
function fetchWithTimeout(url: string): Promise<Response> {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), FETCH_TIMEOUT_MS);
  return fetch(url, { signal: ctrl.signal }).finally(() => clearTimeout(t));
}

async function publicIP(): Promise<string | null> {
  for (const url of [
    'https://api.ipify.org?format=json',
    'https://api64.ipify.org?format=json',
  ]) {
    try {
      const res = await fetchWithTimeout(url);
      const data = await res.json() as { ip?: string };
      if (typeof data.ip === 'string' && data.ip.length > 0) return data.ip;
    } catch { /* try next */ }
  }
  return null;
}

// ─── Layer 3: FingerprintJS ───────────────────────────────────────────────────
async function browserFingerprint(): Promise<string> {
  const fp = await FingerprintJS.load();
  const { visitorId } = await fp.get();
  return `fp_${visitorId}`;
}

// ─── Voter ID resolver ────────────────────────────────────────────────────────
/**
 * Returns a stable voter ID using layered fallbacks.
 *
 *  hw_  Hardware fingerprint  → same for Chrome & Edge & Firefox on same device  ✅ PRIMARY
 *  ip_  Public IP             → same across browsers if no VPN is active          ✅ SECONDARY
 *  fp_  FingerprintJS         → same-browser only (survives incognito)            ⚠  FALLBACK
 *       Auth UID / UUID       → single session only                               ⚠  LAST RESORT
 *
 * localStorage caches the result for speed, but only hw_/ip_ prefixed values
 * are trusted (old fp_ cache from a previous code version is ignored so users
 * don't get a stale non-cross-browser key).
 */
async function getVoterId(): Promise<string> {
  // Fast path: only trust hw_ or ip_ prefixes (cross-browser-safe keys)
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    if (cached?.startsWith('hw_') || cached?.startsWith('ip_')) return cached;
    // Any other prefix (fp_, raw UID from old versions) → re-derive
    if (cached) localStorage.removeItem(STORAGE_KEY);
  } catch { /* localStorage blocked */ }

  // Layer 1: hardware fingerprint — independent of browser app
  const hw = hardwareFingerprint();
  if (hw) {
    try { localStorage.setItem(STORAGE_KEY, hw); } catch { /* ignore */ }
    return hw;
  }

  // Layer 2: public IP — same network = same IP across browsers
  const ip = await publicIP();
  if (ip) {
    const id = `ip_${ip}`;
    try { localStorage.setItem(STORAGE_KEY, id); } catch { /* ignore */ }
    return id;
  }

  // Layer 3: FingerprintJS — browser-level but survives incognito
  try {
    const id = await browserFingerprint();
    try { localStorage.setItem(STORAGE_KEY, id); } catch { /* ignore */ }
    return id;
  } catch { /* ignore */ }

  // Last resort
  const uid = auth.currentUser?.uid ?? crypto.randomUUID();
  try { localStorage.setItem(STORAGE_KEY, uid); } catch { /* ignore */ }
  return uid;
}

// ─── Return type ──────────────────────────────────────────────────────────────
export interface UsePollReturn {
  poll: Poll;
  voteCounts: VoteCounts;
  totalVotes: number;
  userVote: OptionId | null;
  loading: boolean;
  voting: boolean;
  error: string | null;
  vote: (option: OptionId) => Promise<'success' | 'already_voted' | 'error'>;
}

// ─── Hook ─────────────────────────────────────────────────────────────────────
export function usePoll(): UsePollReturn {
  const [poll] = useState<Poll>(HARDCODED_POLL);
  const [voteCounts, setVoteCounts] = useState<VoteCounts>(INITIAL_COUNTS);
  const [totalVotes, setTotalVotes] = useState(0);
  const [userVote, setUserVote] = useState<OptionId | null>(null);
  const [loading, setLoading] = useState(true);
  const [voting, setVoting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [voterId, setVoterId] = useState<string | null>(null);

  useEffect(() => {
    getVoterId()
      .then(setVoterId)
      .catch(() => setError('Voter ID generate કરી શકાઈ નહીં.'));
  }, []);

  useEffect(() => {
    if (!voterId) return;

    const q = query(collection(db, 'votes'), where('pollId', '==', POLL_ID));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const counts: VoteCounts = { bjp: 0, congress: 0, aap: 0 };
        snapshot.forEach((d) => {
          const option = d.data().option as OptionId;
          if (option in counts) counts[option]++;
          if (d.data().voterId === voterId) setUserVote(option);
        });
        setVoteCounts(counts);
        setTotalVotes(Object.values(counts).reduce((a, b) => a + b, 0));
        setLoading(false);
      },
      () => {
        setError('ડેટા લોડ કરવામાં ભૂલ આવી. Page reload કરો.');
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [voterId]);

  const vote = useCallback(
    async (option: OptionId): Promise<'success' | 'already_voted' | 'error'> => {
      if (!voterId || !auth.currentUser) return 'error';

      setVoting(true);
      try {
        const voteDocId = `${voterId}_${POLL_ID}`;
        const voteRef = doc(db, 'votes', voteDocId);
        const existing = await getDoc(voteRef);

        if (existing.exists()) {
          setUserVote(existing.data().option as OptionId);
          return 'already_voted';
        }

        await setDoc(voteRef, {
          pollId: POLL_ID,
          voterId,
          userId: auth.currentUser.uid,
          option,
          createdAt: serverTimestamp(),
        });

        setUserVote(option);
        return 'success';
      } catch {
        setError('Vote આપવામાં ભૂલ આવી. ફરી try કરો.');
        return 'error';
      } finally {
        setVoting(false);
      }
    },
    [voterId],
  );

  return { poll, voteCounts, totalVotes, userVote, loading, voting, error, vote };
}
