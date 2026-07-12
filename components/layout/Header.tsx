"use client";

import ThemeToggle from "./ThemeToggle";
import { Settings } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between rounded-3xl border border-slate-200 bg-white/80 px-8 py-5 backdrop-blur-xl shadow-sm dark:border-slate-800 dark:bg-slate-900/70">

      <div>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white">
          AI-Powered CRM Import
        </h1>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Upload any CSV and let AI automatically map it into your CRM.
        </p>
      </div>

      <div className="flex items-center gap-3">

        <ThemeToggle />

        <button className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:hover:bg-slate-700">
          <Settings size={17} />
          Settings
        </button>

      </div>

    </header>
  );
}