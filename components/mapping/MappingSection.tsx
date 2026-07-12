"use client";

import { useEffect, useState } from "react";
import {
  BrainCircuit,
  Database,
  Loader2,
  CheckCircle2,
  FileText,
  Rows3,
} from "lucide-react";

import { uploadCSV } from "@/services/uploadService";

interface Props {
  file: File;
  onComplete: (result: any) => void;
}

export default function MappingSection({
  file,
  onComplete,
}: Props) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Initializing AI...");

  const [steps, setSteps] = useState({
    upload: false,
    parse: false,
    prompt: false,
    mapping: false,
    validate: false,
    complete: false,
  });

  useEffect(() => {
    async function processCSV() {
      try {
        // Upload
        setStatus("Uploading CSV...");
        setProgress(10);

        await new Promise((r) => setTimeout(r, 600));

        setSteps((prev) => ({ ...prev, upload: true }));

        // Parse
        setStatus("Parsing CSV...");
        setProgress(25);

        await new Promise((r) => setTimeout(r, 600));

        setSteps((prev) => ({ ...prev, parse: true }));

        // Prompt
        setStatus("Loading AI Prompt...");
        setProgress(40);

        await new Promise((r) => setTimeout(r, 600));

        setSteps((prev) => ({ ...prev, prompt: true }));

        // Mapping
        setStatus("AI Mapping CRM Fields...");
        setProgress(60);

        const result = await uploadCSV(file);

        setSteps((prev) => ({ ...prev, mapping: true }));

        // Validation
        setStatus("Validating Records...");
        setProgress(85);

        await new Promise((r) => setTimeout(r, 700));

        setSteps((prev) => ({ ...prev, validate: true }));

        // Complete
        setStatus("Import Completed Successfully");
        setProgress(100);

        setSteps((prev) => ({
          ...prev,
          complete: true,
        }));

        setTimeout(() => {
          onComplete(result);
        }, 1200);
      } catch (error) {
        console.error(error);
        alert("Import Failed");
      }
    }

    processCSV();
  }, [file, onComplete]);

  const StepItem = ({
    done,
    text,
  }: {
    done: boolean;
    text: string;
  }) => (
    <div className="flex items-center gap-3">
      {done ? (
        <CheckCircle2 className="text-green-600" size={20} />
      ) : (
        <Loader2 className="animate-spin text-blue-600" size={20} />
      )}

      <span className="text-slate-700 dark:text-slate-300">
        {text}
      </span>
    </div>
  );

  return (
    <div className="mx-auto mt-10 w-full max-w-4xl">

      <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-lg dark:border-slate-800 dark:bg-slate-900">

        <div className="flex flex-col items-center">

          {/* AI Icon */}

          <div className="rounded-full bg-blue-100 p-6 dark:bg-blue-900/30">

            <BrainCircuit
              size={55}
              className="animate-pulse text-blue-600"
            />

          </div>

          <h2 className="mt-6 text-3xl font-bold text-slate-900 dark:text-white">
            AI Processing Your CSV
          </h2>

          <p className="mt-3 text-center text-slate-500 dark:text-slate-400">
            GrowEasy AI is extracting, cleaning and mapping your CRM records.
          </p>

          {/* File Info */}

          <div className="mt-8 grid w-full grid-cols-3 gap-4">

            <div className="rounded-xl bg-slate-100 p-4 text-center dark:bg-slate-800">

              <FileText className="mx-auto mb-2 text-blue-600" />

              <p className="text-sm text-slate-500">
                File
              </p>

              <p className="mt-1 font-semibold break-all">
                {file.name}
              </p>

            </div>

            <div className="rounded-xl bg-slate-100 p-4 text-center dark:bg-slate-800">

              <Database className="mx-auto mb-2 text-green-600" />

              <p className="text-sm text-slate-500">
                Size
              </p>

              <p className="mt-1 font-semibold">
                {(file.size / 1024).toFixed(1)} KB
              </p>

            </div>

            <div className="rounded-xl bg-slate-100 p-4 text-center dark:bg-slate-800">

              <Rows3 className="mx-auto mb-2 text-purple-600" />

              <p className="text-sm text-slate-500">
                Status
              </p>

              <p className="mt-1 font-semibold text-blue-600">
                Processing
              </p>

            </div>

          </div>

          {/* Progress */}

          <div className="mt-10 w-full">

            <div className="h-4 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">

              <div
                className="h-full rounded-full bg-blue-600 transition-all duration-700"
                style={{
                  width: `${progress}%`,
                }}
              />

            </div>

            <div className="mt-3 flex items-center justify-between">

              <span className="font-semibold text-blue-600">
                {status}
              </span>

              <span className="font-bold text-slate-700 dark:text-white">
                {progress}%
              </span>

            </div>

          </div>

          {/* Checklist */}

          <div className="mt-10 w-full space-y-4 rounded-2xl bg-slate-50 p-6 dark:bg-slate-800">

            <StepItem
              done={steps.upload}
              text="CSV Uploaded"
            />

            <StepItem
              done={steps.parse}
              text="CSV Parsed Successfully"
            />

            <StepItem
              done={steps.prompt}
              text="AI Prompt Loaded"
            />

            <StepItem
              done={steps.mapping}
              text="AI CRM Field Mapping Completed"
            />

            <StepItem
              done={steps.validate}
              text="Records Validated"
            />

            <StepItem
              done={steps.complete}
              text="Import Completed"
            />

          </div>

        </div>

      </div>

    </div>
  );
}