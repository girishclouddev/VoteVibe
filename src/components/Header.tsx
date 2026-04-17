import { MdHowToVote, MdMenuBook } from 'react-icons/md';

interface Props {
  onGuidelinesOpen: () => void;
}

export default function Header({ onGuidelinesOpen }: Props) {
  return (
    /* pt-safe: content clears the status-bar notch on iOS */
    <header className="sticky top-0 z-40 bg-slate-900 shadow-lg pt-safe">
      <div className="max-w-md mx-auto px-4 py-3 flex items-center gap-3">

        {/* App icon — 44 × 44 minimum touch area */}
        <div className="flex-shrink-0 flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600 shadow-md">
          <MdHowToVote className="text-white text-xl" />
        </div>

        {/* Title */}
        <div className="flex-1 min-w-0">
          <h1 className="text-white font-bold text-base leading-tight tracking-wide truncate">
            Live Poll Gujarat
          </h1>
          <p className="text-slate-400 text-xs">Real-time voting results</p>
        </div>

        {/* Right controls */}
        <div className="flex-shrink-0 flex items-center gap-2">

          {/* Guidelines button — 44 × 44 touch target */}
          <button
            onClick={onGuidelinesOpen}
            className="flex items-center gap-1.5 h-11 px-3 rounded-xl
              bg-slate-700 hover:bg-slate-600 active:bg-slate-500
              transition-colors duration-150 touch-manipulation"
            aria-label="મતદાર માર્ગદર્શિકા"
          >
            <MdMenuBook className="text-slate-200 text-lg flex-shrink-0" />
            <span className="text-slate-200 text-xs font-medium xs:inline hidden">
              માર્ગદર્શિકા
            </span>
          </button>

          {/* LIVE pill */}
          <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-slate-800">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="text-emerald-400 text-xs font-semibold tracking-wide">LIVE</span>
          </div>

        </div>
      </div>
    </header>
  );
}
