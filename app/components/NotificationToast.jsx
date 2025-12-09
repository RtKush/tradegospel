
"use client";

import { useEffect, useState } from "react";

export default function NotificationToast({ notifications }) {
  const [visible, setVisible] = useState(false);
  const latest = notifications && notifications.length > 0 ? notifications[0] : null;

  useEffect(() => {
    if (!latest) return;
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 3500);
    return () => clearTimeout(timer);
  }, [latest && latest.id]);

  if (!visible || !latest) return null;

  return (
    <div className="fixed bottom-6 left-1/2 z-40 max-w-md -translate-x-1/2 transform rounded-lg bg-slate-900/95 px-5 py-3 shadow-lg shadow-slate-950/60 border border-slate-700 text-slate-50 flex items-start gap-3">
      <span className="text-2xl leading-none">🔔</span>
      <div className="flex flex-col">
        <span className="text-sm font-semibold">Background notification</span>
        <span className="text-sm text-slate-300 max-w-xs truncate">{latest.message}</span>
      </div>
    </div>
  );
}
