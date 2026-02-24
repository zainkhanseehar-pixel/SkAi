"use client";

import Link from "next/link";

type Props = {
  locale: "en" | "ur";
  halalMode: boolean;
  onToggleLocale: () => void;
  onToggleHalal: () => void;
};

export function Header({ locale, halalMode, onToggleLocale, onToggleHalal }: Props) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 p-4">
        <h1 className="text-xl font-bold text-cyan-400">SKAi</h1>
        <div className="flex items-center gap-2 text-sm">
          <Link href="/dashboard" className="rounded bg-slate-800 px-3 py-1 hover:bg-slate-700">Dashboard</Link>
          <Link href="/profile" className="rounded bg-slate-800 px-3 py-1 hover:bg-slate-700">Profile</Link>
          <Link href="/resources" className="rounded bg-slate-800 px-3 py-1 hover:bg-slate-700">Resources</Link>
          <button onClick={onToggleLocale} className="rounded bg-slate-800 px-3 py-1 hover:bg-slate-700">
            {locale === "en" ? "اردو" : "English"}
          </button>
          <button
            onClick={onToggleHalal}
            className={`rounded px-3 py-1 ${halalMode ? "bg-halal" : "bg-rose-700"}`}
          >
            {halalMode ? "Halal On" : "Halal Off"}
          </button>
        </div>
      </nav>
    </header>
  );
}
