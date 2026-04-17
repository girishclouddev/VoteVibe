// ─── Domain types ────────────────────────────────────────────────────────────

export type OptionId = 'bjp' | 'congress' | 'aap';

export interface Poll {
  id: string;
  title: string;
  description: string;
  options: OptionId[];
}

export interface Vote {
  pollId: string;
  userId: string;
  option: OptionId;
  createdAt: Date;
}

export type VoteCounts = Record<OptionId, number>;

// ─── UI config per party ──────────────────────────────────────────────────────

export interface OptionConfig {
  id: OptionId;
  /** Short English label shown on button */
  label: string;
  /** Full Gujarati party name shown in results */
  labelGu: string;
  /** Tailwind gradient classes for vote button */
  gradient: string;
  /** Tailwind text colour for labels */
  textColor: string;
  /** Tailwind background colour for result bar */
  barColor: string;
  /** Tailwind ring colour on "selected" state */
  ringColor: string;
}

export const OPTION_CONFIGS: Record<OptionId, OptionConfig> = {
  bjp: {
    id: 'bjp',
    label: 'BJP',
    labelGu: 'ભારતીય જનતા પાર્ટી',
    gradient: 'from-orange-500 to-orange-600',
    textColor: 'text-orange-600',
    barColor: 'bg-orange-500',
    ringColor: 'ring-orange-400',
  },
  congress: {
    id: 'congress',
    label: 'Congress',
    labelGu: 'ભારતીય રાષ્ટ્રીય કૉંગ્રેસ',
    gradient: 'from-blue-500 to-blue-700',
    textColor: 'text-blue-600',
    barColor: 'bg-blue-500',
    ringColor: 'ring-blue-400',
  },
  aap: {
    id: 'aap',
    label: 'AAP',
    labelGu: 'આમ આદમી પાર્ટી',
    gradient: 'from-emerald-500 to-emerald-700',
    textColor: 'text-emerald-600',
    barColor: 'bg-emerald-500',
    ringColor: 'ring-emerald-400',
  },
};

// ─── Toast ────────────────────────────────────────────────────────────────────

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: number;
  type: ToastType;
  text: string;
}
