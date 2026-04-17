import { useState, useCallback } from 'react';
import { MdInfo, MdOutlineHowToVote } from 'react-icons/md';
import { usePoll } from '../hooks/usePoll';
import PollOptions from './PollOptions';
import ResultsChart from './ResultsChart';
import ShareButtons from './ShareButtons';
import Toast from './Toast';
import type { ToastMessage, ToastType, OptionId } from '../types';

let toastCounter = 0;

export default function PollPage() {
  const { poll, voteCounts, totalVotes, userVote, loading, voting, error, vote } = usePoll();
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((text: string, type: ToastType = 'info') => {
    const id = ++toastCounter;
    setToasts((prev) => [...prev, { id, type, text }]);
  }, []);

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const handleVote = async (option: OptionId) => {
    const result = await vote(option);
    if (result === 'success') {
      addToast('Vote માટે ધન્યવાદ! 🙏', 'success');
    } else if (result === 'already_voted') {
      addToast('તમે પહેલેથી Vote આપી ચૂક્યા છો.', 'info');
    } else {
      addToast('Vote આપવામાં ભૂલ આવી. ફરી try કરો.', 'error');
    }
  };

  // Loading skeleton
  if (loading) {
    return (
      <main className="max-w-md mx-auto px-4 pt-5 pb-safe space-y-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 space-y-3">
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-200 animate-pulse flex-shrink-0" />
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-slate-200 animate-pulse rounded-full w-3/4" />
              <div className="h-3 bg-slate-100 animate-pulse rounded-full w-1/2" />
            </div>
          </div>
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 rounded-2xl bg-slate-200 animate-pulse" />
          ))}
        </div>
        <div className="h-40 rounded-2xl bg-slate-200 animate-pulse" />
      </main>
    );
  }

  return (
    <>
      <Toast toasts={toasts} onRemove={removeToast} />

      {/* pb-safe ensures content clears the iOS home indicator */}
      <main className="max-w-md mx-auto px-4 pt-5 pb-safe space-y-4">

        {/* Error banner */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm leading-relaxed">
            {error}
          </div>
        )}

        {/* ── Poll card ── */}
        <section className="animate-fadeIn bg-white rounded-2xl shadow-sm border border-slate-100 p-5">

          {/* Title row */}
          <div className="flex items-start gap-3 mb-4">
            <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-indigo-50 flex items-center justify-center">
              <MdOutlineHowToVote className="text-indigo-600 text-2xl" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="font-bold text-slate-800 text-base leading-snug">
                {poll.title}
              </h2>
              <p className="text-slate-500 text-sm mt-1 leading-relaxed">{poll.description}</p>
            </div>
          </div>

          {/* Status badge */}
          {userVote ? (
            <div className="mb-4 text-center text-sm font-semibold text-emerald-700
              bg-emerald-50 rounded-xl py-3 px-4 border border-emerald-200 leading-snug">
              ✅ તમારો vote સફળતાપૂર્વક નોંધાઈ ગયો!
            </div>
          ) : (
            <p className="mb-4 text-center text-slate-500 text-sm">
              નીચે આપેલ option માંથી <strong className="text-slate-700">એક</strong> select કરો
            </p>
          )}

          {/* Voting buttons */}
          <PollOptions
            options={poll.options}
            userVote={userVote}
            voting={voting}
            onVote={handleVote}
          />

          {/* Privacy note */}
          <div className="mt-4 flex items-start gap-2.5 bg-blue-50 rounded-xl p-3.5 border border-blue-100">
            <MdInfo className="flex-shrink-0 text-blue-400 mt-0.5 text-base" />
            <p className="text-blue-700 text-xs leading-relaxed">
              દરેક વ્યક્તિ ફક્ત એક જ વાર Vote આપી શકે છે અને તમારો data (નામ, મોબાઈલ, IP) કોઈને
              પણ બતાવવામાં નહીં આવે, માત્ર કુલ result public રહેશે.
            </p>
          </div>
        </section>

        {/* ── Live results ── */}
        <ResultsChart
          voteCounts={voteCounts}
          totalVotes={totalVotes}
          userVote={userVote}
        />

        {/* ── Share ── */}
        <ShareButtons onToast={addToast} />

      </main>
    </>
  );
}
