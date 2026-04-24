import { motion } from 'motion/react';
import { PANEL_CONFIGS } from '@/config/panels';
import { DashboardFooter } from '@/components/DashboardFooter';
import { DashboardHeader } from '@/components/DashboardHeader';
import { PanelCard } from '@/components/PanelCard';
import { buildFrameSource } from '@/lib/frame-source';

type DashboardScreenProps = {
  url: string;
  setUrl: (value: string) => void;
  sessionId: string;
};

export function DashboardScreen({
  url,
  setUrl,
  sessionId,
}: DashboardScreenProps) {
  const frameSource = buildFrameSource(url);
  const hasInput = url.trim().length > 0;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex h-screen flex-col overflow-hidden"
    >
      <DashboardHeader url={url} setUrl={setUrl} />

      <main className="grid flex-1 grid-cols-1 gap-4 overflow-hidden bg-[#F1F5F9]/30 p-4 md:grid-cols-4">
        {PANEL_CONFIGS.map((panel, index) => (
          <PanelCard
            key={panel.version}
            panel={panel}
            frame={frameSource?.frames.find(
              (frame) => frame.version === panel.version,
            )}
            hasInput={hasInput}
            index={index}
          />
        ))}
      </main>

      <DashboardFooter sessionId={sessionId} baseUrl={frameSource?.baseUrl} />
    </motion.div>
  );
}
