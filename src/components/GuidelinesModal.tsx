import { useEffect } from 'react';
import { MdClose, MdHowToVote, MdLightbulb, MdVerified, MdCampaign, MdPublic, MdRocketLaunch, MdGroups } from 'react-icons/md';

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function GuidelinesModal({ open, onClose }: Props) {
  // Lock body scroll while sheet is open (prevents background scroll on iOS)
  useEffect(() => {
    if (open) {
      document.body.classList.add('modal-open');
    } else {
      document.body.classList.remove('modal-open');
    }
    return () => document.body.classList.remove('modal-open');
  }, [open]);

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Bottom sheet — slides up from the very bottom edge */}
      <div className="fixed inset-x-0 bottom-0 z-50 animate-sheetUp">
        <div className="max-w-md mx-auto bg-white rounded-t-3xl shadow-2xl flex flex-col"
             style={{ maxHeight: '88dvh' }}>

          {/* Drag handle */}
          <div className="flex justify-center pt-3 pb-1 flex-shrink-0">
            <div className="w-12 h-1.5 bg-slate-200 rounded-full" />
          </div>

          {/* Sheet header */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-slate-100 flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-100 flex items-center justify-center">
                <MdHowToVote className="text-indigo-600 text-lg" />
              </div>
              <h2 className="font-bold text-slate-800 text-base">મતદાર માર્ગદર્શિકા</h2>
            </div>
            {/* 44×44 close button */}
            <button
              onClick={onClose}
              className="w-11 h-11 rounded-full bg-slate-100 active:bg-slate-200
                flex items-center justify-center transition-colors touch-manipulation"
              aria-label="Close"
            >
              <MdClose className="text-slate-500 text-xl" />
            </button>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 space-y-4">

            <Card
              icon={<MdHowToVote className="text-indigo-600 text-xl" />}
              bg="bg-indigo-50 border-indigo-100"
              iconBg="bg-indigo-100"
              title="તમારો મત ખૂબ જ મહત્વનો છે 🗳️"
              titleColor="text-indigo-800"
              body="મતદાન માત્ર અધિકાર નથી, પણ જવાબદારી પણ છે."
              bodyColor="text-indigo-700"
            />

            <Card
              icon={<MdVerified className="text-emerald-600 text-xl" />}
              bg="bg-emerald-50 border-emerald-100"
              iconBg="bg-emerald-100"
              title="સાચી માહિતી સાથે મત આપો"
              titleColor="text-emerald-800"
              body="સાચી માહિતી સાથે મત આપવો અને અન્ય લોકોને પણ જાગૃત કરવું ખૂબ જરૂરી છે."
              bodyColor="text-emerald-700"
            />


            <Card
              icon={<MdLightbulb className="text-blue-600 text-xl" />}
              bg="bg-blue-50 border-blue-100"
              iconBg="bg-blue-100"
              title="યાદ રાખો"
              titleColor="text-blue-800"
              body="દરેક vote ગણાય છે. તમારો એક મત બદલાવ લાવી શકે છે."
              bodyColor="text-blue-700"
            />

            <Card
              icon={<MdCampaign className="text-purple-600 text-xl" />}
              bg="bg-purple-50 border-purple-100"
              iconBg="bg-purple-100"
              title="તમારો મત – તમારો અવાજ 🗳️"
              titleColor="text-purple-800"
              body="તમારો મત તમારો અવાજ છે. દરેક મત દેશના ભવિષ્યને દિશા આપે છે. તમારો એક મત પણ ફેરફાર લાવી શકે છે."
              bodyColor="text-purple-700"
            />

            <Card
              icon={<MdPublic className="text-green-600 text-xl" />}
              bg="bg-green-50 border-green-100"
              iconBg="bg-green-100"
              title="જાગૃત નાગરિક બનો 🇮🇳"
              titleColor="text-green-800"
              body="જાગૃત નાગરિક બનવું આપણી જવાબદારી છે. મતદાન પહેલા માહિતી મેળવો, વિચારીને નિર્ણય લો અને અન્ય લોકોને પણ મતદાન માટે પ્રેરિત કરો."
              bodyColor="text-green-700"
            />

            <Card
              icon={<MdRocketLaunch className="text-yellow-600 text-xl" />}
              bg="bg-yellow-50 border-yellow-100"
              iconBg="bg-yellow-100"
              title="યુવાનોની ભૂમિકા 🚀"
              titleColor="text-yellow-800"
              body="યુવાનો દેશનો ભવિષ્ય છે. તમારો મત દેશને નવી દિશા આપી શકે છે. સક્રિય બનો અને લોકશાહી મજબૂત બનાવો."
              bodyColor="text-yellow-700"
            />

            <Card
              icon={<MdGroups className="text-teal-600 text-xl" />}
              bg="bg-teal-50 border-teal-100"
              iconBg="bg-teal-100"
              title="સમાજને જાગૃત કરો"
              titleColor="text-teal-800"
              body="આ poll માત્ર મનોરંજન માટે છે, પરંતુ વાસ્તવિક ચૂંટણીમાં તમારો મત દેશના ભવિષ્યને અસર કરે છે."
              bodyColor="text-teal-700"
            />

          </div>

          {/* Sticky footer button — respects home indicator */}
          <div className="flex-shrink-0 px-5 pt-3 pb-safe border-t border-slate-100 bg-white">
            <button
              onClick={onClose}
              className="w-full min-h-[52px] rounded-2xl bg-indigo-600 active:bg-indigo-700
                text-white font-bold text-base
                touch-manipulation transition-all duration-150 active:scale-[0.98] shadow-md"
            >
              સમજાઈ ગયું ✓
            </button>
          </div>

        </div>
      </div>
    </>
  );
}

// ── Small helper to avoid repeating card markup ──────────────────────────────
interface CardProps {
  icon: React.ReactNode;
  bg: string;
  iconBg: string;
  title: string;
  titleColor: string;
  body: string;
  bodyColor: string;
}

function Card({ icon, bg, iconBg, title, titleColor, body, bodyColor }: CardProps) {
  return (
    <div className={`flex items-start gap-3 rounded-2xl p-4 border ${bg}`}>
      <div className={`flex-shrink-0 w-10 h-10 rounded-xl ${iconBg} flex items-center justify-center`}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`font-semibold text-sm mb-1 leading-snug ${titleColor}`}>{title}</p>
        <p className={`text-sm leading-relaxed ${bodyColor}`}>{body}</p>
      </div>
    </div>
  );
}
