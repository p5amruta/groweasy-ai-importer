"use client";

import {
  Upload,
  Table,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

interface ProgressStepperProps {
  currentStep: number;
  maxStepReached: number;
  onStepClick: (step: number) => void;
}

const steps = [
  {
    icon: Upload,
    title: "Upload CSV",
  },
  {
    icon: Table,
    title: "Preview Data",
  },
  {
    icon: Sparkles,
    title: "AI Mapping",
  },
  {
    icon: CheckCircle2,
    title: "Results",
  },
];

export default function ProgressStepper({
  currentStep,
  maxStepReached,
  onStepClick,
}: ProgressStepperProps) {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="rounded-2xl border border-slate-200 bg-white/80 p-4 backdrop-blur-xl shadow-sm dark:border-slate-800 dark:bg-slate-900/70">

        <div className="relative flex justify-between">

          <div className="absolute left-10 right-10 top-4 h-[2px] bg-slate-200 dark:bg-slate-700" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            const stepNumber = index + 1;

            const active = stepNumber <= currentStep;

            const clickable = stepNumber <= maxStepReached;

            return (
              <button
                key={step.title}
                type="button"
                onClick={() => clickable && onStepClick(stepNumber)}
                disabled={!clickable}
                className={`relative z-10 flex flex-col items-center transition-all duration-300

                ${
                  clickable
                    ? "cursor-pointer hover:scale-105"
                    : "cursor-not-allowed opacity-50"
                }`}
              >
                <div
                  className={`flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-300

                  ${
                    active
                      ? "border-blue-600 bg-blue-600 text-white shadow-lg shadow-blue-500/40"
                      : "border-slate-300 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900"
                  }`}
                >
                  <Icon size={15} />
                </div>

                <p
                  className={`mt-2 text-xs font-medium transition-colors

                  ${
                    active
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {step.title}
                </p>

              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
}