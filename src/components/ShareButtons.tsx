import { MdContentCopy, MdShare } from 'react-icons/md';

interface Props {
  onToast: (text: string, type: 'success' | 'error' | 'info') => void;
}

export default function ShareButtons({ onToast }: Props) {
  const url       = window.location.href;
  const shareText = 'BJP, Congress કે AAP – તમારો કિંમતી મત કોને? Vote આપો અને live result જુઓ! 🗳️';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      onToast('Link copy થઈ ગઈ! ✓', 'success');
    } catch {
      onToast('Link copy કરી શકાઈ નહીં.', 'error');
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Live Poll Gujarat 🗳️', text: shareText, url });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          onToast('Share કરી શકાઈ નહીં.', 'error');
        }
      }
    } else {
      await handleCopy();
    }
  };

  return (
    <div className="animate-slideUp-delay2 bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
      <p className="text-slate-600 text-sm mb-4 leading-relaxed text-center">
        આ poll તમારા group માં share કરો – નીચેના button થી link copy અથવા share કરો. 👇
      </p>

      <div className="flex gap-3">
        {/* Copy Link */}
        <button
          onClick={handleCopy}
          className="flex-1 flex items-center justify-center gap-2
            min-h-[52px] px-4 rounded-2xl
            bg-slate-100 active:bg-slate-200
            text-slate-700 font-semibold text-sm
            touch-manipulation transition-all duration-150 active:scale-95"
        >
          <MdContentCopy className="text-xl flex-shrink-0" />
          <span>Copy Link</span>
        </button>

        {/* Share */}
        <button
          onClick={handleShare}
          className="flex-1 flex items-center justify-center gap-2
            min-h-[52px] px-4 rounded-2xl
            bg-gradient-to-r from-indigo-500 to-indigo-600
            active:from-indigo-700 active:to-indigo-700
            text-white font-semibold text-sm shadow-md
            touch-manipulation transition-all duration-150 active:scale-95"
        >
          <MdShare className="text-xl flex-shrink-0" />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
}
