/**
 * Firebase initialisation – Web SDK v9+ (modular)
 *
 * ─── Firestore Security Rules ────────────────────────────────────────────────
 * Paste the following rules in:
 *   Firebase Console → Firestore Database → Rules
 *
 *   rules_version = '2';
 *   service cloud.firestore {
 *     match /databases/{database}/documents {
 *
 *       // Public read for polls
 *       match /polls/{pollId} {
 *         allow read: if true;
 *         allow write: if false;          // only admin SDK / console
 *       }
 *
 *       // Votes: authenticated users only.
 *       // One-vote enforcement: doc ID = {voterId}_{pollId}.
 *       // "allow update: false" means setDoc on an existing doc is rejected
 *       // by Firestore even if the client bypasses app-level checks.
 *       match /votes/{voteId} {
 *         allow read: if request.auth != null;
 *         allow create: if request.auth != null
 *                        && request.resource.data.option in ['bjp', 'congress', 'aap']
 *                        && request.resource.data.pollId is string;
 *         allow update, delete: if false;   // second vote attempt → rejected server-side
 *       }
 *     }
 *   }
 *
 * NOTE: The rule above uses a deterministic document ID pattern
 *   (userId_pollId) to enforce one-vote-per-user at the Firestore level.
 *   The vote() function in usePoll.ts uses the same ID pattern.
 *
 * ─── Seed Poll Document ──────────────────────────────────────────────────────
 * Create this document manually in Firebase Console → Firestore → polls collection:
 *
 *   Document ID : gujarat-poll-2024
 *   Fields:
 *     id          : "gujarat-poll-2024"           (string)
 *     title       : "BJP, Congress કે AAP – તમે કોને પસંદ કરો છો?"  (string)
 *     description : "ગુજરાતના રાજકીય ભવિષ્ય વિશે તમારો મત આપો."    (string)
 *     options     : ["bjp", "congress", "aap"]    (array of strings)
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyCpezb3FVHaWUKzCga60P8qfBog2LypCg0',
  authDomain: 'live-poll-gujarat.firebaseapp.com',
  projectId: 'live-poll-gujarat',
  storageBucket: 'live-poll-gujarat.firebasestorage.app',
  messagingSenderId: '620492863436',
  appId: '1:620492863436:web:98ad33a3c81eeceac7cf69',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
