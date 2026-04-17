import { GiBroom } from 'react-icons/gi';
import { FaHandPeace, FaHandPaper } from 'react-icons/fa';
import { MdCheckCircle, MdHourglassEmpty } from 'react-icons/md';
import { OPTION_CONFIGS } from '../types';
import type { OptionId } from '../types';

const PartyIcon = ({ id }: { id: OptionId }) => {
  const cls = 'text-3xl flex-shrink-0';
  if (id === 'bjp')     return <FaHandPeace  className={cls} />;
  if (id === 'congress') return <FaHandPaper  className={cls} />;
  return                        <GiBroom      className={cls} />;
};

interface Props {
  options: OptionId[];
  userVote: OptionId | null;
  voting: boolean;
  onVote: (option: OptionId) => void;
}

export default function PollOptions({ options, userVote, voting, onVote }: Props) {
  const hasVoted = userVote !== null;

  return (
    <div className="space-y-3">
      {options.map((id) => {
        const cfg = OPTION_CONFIGS[id];
        const isSelected  = userVote === id;
        const isDisabled  = hasVoted || voting;

        return (
          <button
            key={id}
            onClick={() => !isDisabled && onVote(id)}
            disabled={isDisabled}
            aria-pressed={isSelected}
            /* min-h-[64px] guarantees a comfortable 64 px tall touch target */
            className={[
              'w-full min-h-[64px] flex items-center gap-4 px-5 py-4',
              'rounded-2xl text-white font-semibold shadow-md select-none',
              'touch-manipulation transition-all duration-200',
              `bg-gradient-to-r ${cfg.gradient}`,
              isSelected
                ? `ring-4 ${cfg.ringColor} ring-offset-2 ring-offset-slate-50 scale-[1.02] shadow-lg`
                : '',
              !isDisabled
                ? 'active:scale-[0.97] cursor-pointer'
                : 'cursor-default',
              hasVoted && !isSelected ? 'opacity-40 grayscale' : '',
            ]
              .filter(Boolean)
              .join(' ')}
          >
            {/* Party icon */}
            <span className="flex-shrink-0 w-9 flex items-center justify-center">
              <PartyIcon id={id} />
            </span>

            {/* Labels */}
            <span className="flex-1 text-left">
              <span className="block text-xl font-bold leading-tight">{cfg.label}</span>
              <span className="block text-xs text-white/75 font-normal mt-0.5">{cfg.labelGu}</span>
            </span>

            {/* Right indicator */}
            <span className="flex-shrink-0 w-7 flex items-center justify-center">
              {voting && !hasVoted ? (
                <MdHourglassEmpty className="text-2xl animate-pulse" />
              ) : isSelected ? (
                <MdCheckCircle className="text-2xl drop-shadow" />
              ) : null}
            </span>
          </button>
        );
      })}
    </div>
  );
}
