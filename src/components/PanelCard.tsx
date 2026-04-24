import { motion } from 'motion/react';
import type { Frame } from '@/lib/frame-source';
import type { Panel } from '@/config/panels';

type PanelCardProps = {
  panel: Panel;
  frame?: Frame;
  hasInput: boolean;
  index: number;
};

export function PanelCard({ panel, frame, hasInput, index }: PanelCardProps) {
  const Icon = panel.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.05 }}
      className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
    >
      <div className="flex items-center justify-center border-b border-slate-100 bg-white px-4 py-3">
        <div className="flex items-center gap-2">
          <span
            className={`text-[10px] font-black uppercase tracking-[0.2em] ${panel.color}`}
          >
            {panel.title}
          </span>
          <span className="rounded-full bg-slate-100 px-2 py-1 text-[9px] font-black uppercase tracking-widest text-slate-500">
            ver {panel.version}
          </span>
        </div>
      </div>

      <div className="relative flex flex-1 items-center justify-center bg-slate-50/30">
        {frame ? (
          <iframe
            src={frame.src}
            className="h-full w-full border-none"
            title={panel.title}
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="flex flex-col items-center gap-4 px-6 text-center text-slate-300">
            <Icon
              className={`h-12 w-12 ${panel.color} opacity-20`}
              strokeWidth={1.5}
            />
            <span className="text-[10px] font-bold uppercase tracking-widest">
              {hasInput ? 'link không hợp lệ' : 'iframe placeholder'}
            </span>
            {hasInput ? (
              <span className="text-xs font-medium text-slate-400">
                Dán một URL đầy đủ để hệ thống tách params và thêm `ver=
                {panel.version}`.
              </span>
            ) : null}
          </div>
        )}
      </div>
    </motion.div>
  );
}
