import { HelpCircle, Link2, Settings } from 'lucide-react';

type DashboardHeaderProps = {
  url: string;
  setUrl: (value: string) => void;
};

export function DashboardHeader({ url, setUrl }: DashboardHeaderProps) {
  return (
    <header className="z-20 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-3">
      <div className="flex items-center gap-3">
        <img src="/images/LogoRetion.svg" alt="Retion" className="h-8 w-auto" />
        <span className="font-bold tracking-tight text-slate-800">
          AITest Lab
        </span>
      </div>

      <div className="group relative mx-8 max-w-xl flex-1">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
          <Link2 className="h-4 w-4" />
        </div>
        <input
          type="url"
          placeholder="Dán link nguồn để import params..."
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          className="w-full rounded-lg border border-slate-200 bg-slate-50 py-1.5 pl-9 pr-4 text-sm transition-all placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
        />
      </div>

      <div className="flex items-center gap-4 text-slate-400">
        <HelpCircle className="h-5 w-5 cursor-pointer transition-colors hover:text-slate-600" />
        <Settings className="h-5 w-5 cursor-pointer transition-colors hover:text-slate-600" />
      </div>
    </header>
  );
}
