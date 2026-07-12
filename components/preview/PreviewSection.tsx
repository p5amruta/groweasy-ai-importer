"use client";

import { useEffect, useState } from "react";
import Papa from "papaparse";
import {
  FileText,
  Database,
  Rows3,
  ArrowRight,
} from "lucide-react";

interface Props {
  file: File;
  onContinue: () => void;
}

export default function PreviewSection({
  file,
  onContinue,
}: Props) {
  const [headers, setHeaders] = useState<string[]>([]);
  const [rows, setRows] = useState<Record<string, string>[]>([]);

  useEffect(() => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        const data = result.data as Record<string, string>[];

        setRows(data);

        if (data.length > 0) {
          setHeaders(Object.keys(data[0]));
        }
      },
    });
  }, [file]);

  return (
    <div className="mx-auto mt-8 w-full max-w-6xl space-y-6">

      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-slate-900 dark:text-white">
          CSV Preview
        </h2>

        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Review your uploaded CSV before AI begins processing.
        </p>
      </div>

      {/* File Summary */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">

        <div className="flex items-center justify-between">

          <div className="flex items-center gap-4">

            <div className="rounded-2xl bg-blue-100 p-4 dark:bg-blue-900/30">
              <FileText className="text-blue-600 dark:text-blue-400" />
            </div>

            <div>
              <h3 className="font-semibold text-slate-900 dark:text-white">
                {file.name}
              </h3>

              <p className="text-sm text-slate-500">
                {(file.size / 1024).toFixed(1)} KB
              </p>
            </div>

          </div>

          <div className="flex gap-8">

            <div className="text-center">
              <Database className="mx-auto mb-1 text-blue-600" />
              <p className="text-xl font-bold text-slate-900 dark:text-white">
                {headers.length}
              </p>
              <p className="text-xs text-slate-500">
                Columns
              </p>
            </div>

            <div className="text-center">
              <Rows3 className="mx-auto mb-1 text-emerald-600" />
              <p className="text-xl font-bold text-slate-900 dark:text-white">
                {rows.length}
              </p>
              <p className="text-xs text-slate-500">
                Rows
              </p>
            </div>

          </div>

        </div>

      </div>

      {/* Preview Table */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">

        <div className="border-b border-slate-200 bg-slate-50 px-6 py-4 dark:border-slate-800 dark:bg-slate-800">
          <h3 className="font-semibold text-slate-900 dark:text-white">
            Data Preview
          </h3>

          <p className="text-sm text-slate-500">
            Showing first 10 rows
          </p>
        </div>

        <div className="max-h-[450px] overflow-auto">

          <table className="w-full">

            <thead className="sticky top-0 bg-slate-100 dark:bg-slate-800">
              <tr>
                {headers.map((header) => (
                  <th
                    key={header}
                    className="whitespace-nowrap px-6 py-4 text-left text-sm font-semibold text-slate-700 dark:text-slate-200"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {rows.slice(0, 10).map((row, index) => (
                <tr
                  key={index}
                  className="border-t transition-colors hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50"
                >
                  {headers.map((header) => (
                    <td
                      key={header}
                      className="whitespace-nowrap px-6 py-4 text-sm text-slate-700 dark:text-slate-300"
                    >
                      {row[header]}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </div>

      {/* Footer */}
      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
            ✔ Please verify the data before importing.
          </p>

          <p className="mt-1 text-xs text-slate-500">
            After confirmation, AI will begin processing and mapping your CSV records.
          </p>
        </div>

        <button
          onClick={onContinue}
          className="flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-blue-700"
        >
          Confirm Import
          <ArrowRight size={18} />
        </button>

      </div>

    </div>
  );
}