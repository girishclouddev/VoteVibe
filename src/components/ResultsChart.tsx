import { GiBroom } from 'react-icons/gi';
import { FaHandPeace, FaHandPaper } from 'react-icons/fa';
import { MdBarChart, MdPeople } from 'react-icons/md';
import { OPTION_CONFIGS } from '../types';
import type { OptionId, VoteCounts } from '../types';

const PartyIcon = ({ id, className }: { id: OptionId; className?: string }) => {
  if (id === 'bjp')      return <FaHandPeace  className={className} />;
  if (id === 'congress') return <FaHandPaper  className={className} />;
  return                        <GiBroom      className={className} />;
};

interface Props {
  voteCounts: VoteCounts;
  totalVotes: number;
  userVote: OptionId | null;
}

const ORDER: OptionId[] = ['bjp', 'congress', 'aap'];

export default function ResultsChart({ voteCounts, totalVotes, userVote }: Props) {
  return (
    <div className="animate-slideUp bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">

      {/* Header row */}
      <div className="flex items-center gap-2 px-5 py-4 border-b border-slate-100 bg-slate-50">
        <MdBarChart className="text-indigo-500 text-xl flex-shrink-0" />
        <h2 className="font-bold text-slate-700 text-sm uppercase tracking-wider">Live Results</h2>
        <div className="ml-auto flex items-center gap-1.5 bg-white border border-slate-200 rounded-full px-3 py-1.5 shadow-sm">
          <MdPeople className="text-slate-400 text-sm" />
          <span className="text-slate-600 text-xs font-semibold">
            {totalVotes.toLocaleString()} votes
          </span>
        </div>
      </div>

      {/* Bars */}
      <div className="px-5 py-5 space-y-5">
        {ORDER.map((id) => {
          const cfg   = OPTION_CONFIGS[id];
          const count = voteCounts[id];
          const pct   = totalVotes > 0 ? Math.round((count / totalVotes) * 100) : 0;
          const isUserChoice = userVote === id;

          return (
            <div key={id}>
              {/* Label row */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <PartyIcon id={id} className={`text-xl ${cfg.textColor}`} />
                  <span className={`font-bold text-sm ${cfg.textColor}`}>{cfg.label}</span>
                  {isUserChoice && (
                    <span className="text-[11px] bg-indigo-100 text-indigo-600 font-semibold
                      px-2 py-0.5 rounded-full leading-tight">
                      તમારો vote ✓
                    </span>
                  )}
                </div>
                <div className="text-right ml-2 flex-shrink-0">
                  <span className="font-bold text-slate-700 text-base">{pct}%</span>
                  <span className="text-slate-400 text-xs ml-1">({count.toLocaleString()})</span>
                </div>
              </div>

              {/* Bar track — h-5 for visibility on mobile */}
              <div className="h-5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${cfg.barColor} rounded-full transition-all duration-700 ease-out`}
                  style={{ width: `${Math.max(pct, pct > 0 ? 2 : 0)}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {totalVotes === 0 && (
        <p className="text-center text-slate-400 text-sm pb-5 -mt-2">
          હજી કોઈ vote નથી. પ્રથમ vote આપો!
        </p>
      )}
    </div>
  );
}
