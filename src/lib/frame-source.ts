import { PANEL_CONFIGS, type Panel } from '@/config/panels';

export type Frame = Panel & { src: string };

export type FrameSource = {
  baseUrl: string;
  frames: Frame[];
};

export function buildFrameSource(rawUrl: string): FrameSource | null {
  const trimmedUrl = rawUrl.trim();

  if (!trimmedUrl) {
    return null;
  }

  try {
    const parsedUrl = new URL(trimmedUrl);
    const baseUrl = `${parsedUrl.origin}${parsedUrl.pathname}`;

    const frames = PANEL_CONFIGS.map((panel) => {
      const frameUrl = new URL(baseUrl);

      parsedUrl.searchParams.forEach((value, key) => {
        frameUrl.searchParams.append(key, value);
      });

      frameUrl.searchParams.set('ver', panel.version);

      return {
        ...panel,
        src: frameUrl.toString(),
      };
    });

    return { baseUrl, frames };
  } catch {
    return null;
  }
}
