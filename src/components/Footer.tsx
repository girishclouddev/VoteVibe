import { MdInfo, MdCode } from 'react-icons/md';

export default function Footer() {
  return (
    <footer className="mt-6 px-4 pb-safe space-y-3">
      {/* Disclaimer */}
      <div className="max-w-md mx-auto flex items-start gap-2 text-slate-500 text-xs leading-relaxed">
        <MdInfo className="flex-shrink-0 mt-0.5 text-slate-400 text-base" />
        <p>
          આ survey માત્ર જનમત માટે છે, કોઈ પણ રાજકીય પક્ષની અધિકૃત પોલ નથી.
          This is an independent public opinion survey and is not affiliated with
          any political party.
        </p>
      </div>

      {/* Credit */}
      <div className="max-w-md mx-auto flex items-center justify-center gap-1.5 text-slate-400 text-[11px] pb-2">
        <MdCode className="text-slate-300 text-sm flex-shrink-0" />
        <span>Designed &amp; Developed by</span>
        <span className="font-semibold text-slate-500">Girish Jadav</span>
      </div>
    </footer>
  );
}
