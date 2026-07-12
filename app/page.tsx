"use client";

import { useState } from "react";

import UploadSection from "@/components/upload/UploadSection";
import PreviewSection from "@/components/preview/PreviewSection";
import MappingSection from "@/components/mapping/MappingSection";

import ThemeToggle from "@/components/layout/ThemeToggle";
import ProgressStepper from "@/components/layout/ProgressStepper";
import ResultsSection from "@/components/result/ResultsSection";

import { Bell } from "lucide-react";

export default function Home() {
  const [currentStep, setCurrentStep] = useState(1);
  const [maxStepReached, setMaxStepReached] = useState(1);

  const [file, setFile] = useState<File | null>(null);

  const [importResult, setImportResult] = useState<any>(null);

  // STEP 1 → Upload Complete
  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setCurrentStep(2);
    setMaxStepReached(2);
  };

  // STEP 2 → Preview Complete
  const handleContinue = () => {
    setCurrentStep(3);
    setMaxStepReached(3);
  };

  // STEP 3 → AI Processing Complete
  const handleImportComplete = (result: any) => {
    setImportResult(result);

    setCurrentStep(4);
    setMaxStepReached(4);
  };

  const handleStepClick = (step: number) => {
    if (step <= maxStepReached) {
      setCurrentStep(step);
    }
  };

  const handleImportAnother = () => {
  setFile(null);
  setImportResult(null);
  setCurrentStep(1);
  setMaxStepReached(1);
};

  return (
    <main className="min-h-screen bg-slate-100 transition-colors dark:bg-slate-950">
      <section className="mx-auto max-w-7xl">

        {/* Navbar */}

        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/80 px-8 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/70">

          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              AI CSV Importer
            </h1>

            <p className="text-sm text-slate-500 dark:text-slate-400">
              Import CSV files into your CRM using AI
            </p>
          </div>

          <div className="flex items-center gap-4">

            <button className="rounded-xl border border-slate-200 bg-white p-2 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800">
              <Bell size={20} />
            </button>

            <ThemeToggle />

          </div>

        </header>

        {/* Main Content */}

        <div className="space-y-4 p-6">

          <ProgressStepper
            currentStep={currentStep}
            maxStepReached={maxStepReached}
            onStepClick={handleStepClick}
          />

          {/* STEP 1 : Upload */}

          {currentStep === 1 && (
            <UploadSection
              file={file}
              onFileSelect={handleFileSelect}
            />
          )}

          {/* STEP 2 : Preview */}

          {currentStep === 2 && file && (
            <PreviewSection
              file={file}
              onContinue={handleContinue}
            />
          )}

          {/* STEP 3 : AI Processing */}

          {currentStep === 3 && file && (
            <MappingSection
              file={file}
              onComplete={handleImportComplete}
            />
          )}

          {/* STEP 4 : Results */}

          {currentStep === 4 && importResult && (
  <ResultsSection
    result={importResult}
    onImportAnother={handleImportAnother}
  />
)}

        </div>

      </section>
    </main>
  );
}