"use client";

import {
  Upload,
  Table,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

const items = [
  {
    icon: Upload,
    title: "Upload",
    active: true,
  },
  {
    icon: Table,
    title: "Preview",
    active: false,
  },
  {
    icon: Sparkles,
    title: "AI Mapping",
    active: false,
  },
  {
    icon: CheckCircle2,
    title: "Results",
    active: false,
  },
];

export default function Sidebar() {
  return (
    <aside
      className="
        w-56
        border-r
        border-slate-200
        bg-gradient-to-b
        from-white
        to-slate-50

        dark:from-slate-950
        dark:to-slate-900
        p-7
        transition-colors
        duration-300

        dark:bg-slate-950
        dark:border-slate-800
      "
    >
      {/* Logo */}
      <div>
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">
          AI Powered
        </span>

        <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
          GrowEasy
        </h1>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          AI CSV Importer
        </p>
      </div>

      {/* Navigation */}
      <div className="mt-12 space-y-3">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.title}
              className={`flex w-full items-center gap-3 rounded-xl p-3 transition-all duration-300 ${
                item.active
                  ? "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">
                {item.title}
              </span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}