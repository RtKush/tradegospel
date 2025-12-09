
"use client";

export default function Header({ unreadCount = 0, onOpenNotifications }) {
  return (
    <header className="w-full border-b border-slate-800 bg-slate-950/90 backdrop-blur sticky top-0 z-30">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
         
          <div>
            <h1 className="text-2xl font-semibold tracking-tight leading-tight">
              Image Blog
            </h1>
            <p className="text-sm text-slate-400">
              Features :- Masonry feed • Infinite scroll • Background notifications
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenNotifications}
          className="relative inline-flex items-center justify-center rounded-full border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-100 hover:bg-slate-800 transition"
        >
          <span className="mr-1.5">Notifications</span>
          <span aria-hidden="true">🔔</span>
          {unreadCount > 0 && (
            <span className="ml-1 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-emerald-500 text-[0.65rem] font-bold text-slate-900 px-1.5">
              {unreadCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
}
