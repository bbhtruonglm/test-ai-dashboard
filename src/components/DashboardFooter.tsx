import { ChevronDown, Layout, Play, Settings } from 'lucide-react';

type DashboardFooterProps = {
  sessionId: string;
  baseUrl?: string;
};

export function DashboardFooter({ sessionId, baseUrl }: DashboardFooterProps) {
  return (
    <footer className="z-20 flex items-center justify-between border-t border-slate-200 bg-white px-6 py-4">
      <div className="flex items-center gap-6">
        <div className="relative group">
          <button className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50">
            <Layout className="h-4 w-4" />
            Kịch bản
            <ChevronDown className="ml-1 h-4 w-4 opacity-50" />
          </button>
        </div>

        <div className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-400">
          SESSION ID
          <span className="rounded bg-slate-100 px-2 py-1 font-mono tracking-normal text-slate-600">
            #{sessionId}
          </span>
        </div>

        {baseUrl ? (
          <div className="hidden items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-400 xl:flex">
            BASE URL
            <span className="max-w-[320px] truncate rounded bg-slate-100 px-2 py-1 font-mono normal-case tracking-normal text-slate-600">
              {baseUrl}
            </span>
          </div>
        ) : null}
      </div>

      <div className="flex items-center gap-8">
        <div className="flex items-center gap-10">
          <div className="group flex cursor-pointer flex-col items-center gap-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-100">
              <Settings className="h-4 w-4" />
            </div>
            <span className="text-[9px] font-black uppercase tracking-widest text-blue-600">
              Kịch bản
            </span>
          </div>

          <div className="group flex cursor-pointer flex-col items-center gap-1 opacity-40 transition-opacity hover:opacity-100">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors group-hover:bg-slate-100">
              <Play className="h-4 w-4" />
            </div>
            <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">
              Bắt đầu
            </span>
          </div>
        </div>

        <button className="flex items-center gap-3 rounded-xl bg-[#0047D5] px-10 py-3 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-blue-500/20 transition-all active:scale-[0.98] hover:bg-blue-700">
          BẮT ĐẦU
          <Play className="h-4 w-4 fill-current" />
        </button>
      </div>
    </footer>
  );
}
