/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { DashboardScreen } from '@/components/DashboardScreen';

const DEFAULT_IFRAME_URL =
  import.meta.env.VITE_DEFAULT_IFRAME_URL?.trim() ?? '';

export default function App() {
  const [url, setUrl] = useState(DEFAULT_IFRAME_URL);
  const [sessionId] = useState(`AX-${Math.floor(Math.random() * 9000) + 1000}`);

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-900 selection:bg-blue-100">
      <DashboardScreen url={url} setUrl={setUrl} sessionId={sessionId} />
    </div>
  );
}
