"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";

export default function UploadCard() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setSelectedFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "text/csv": [".csv"],
    },
    multiple: false,
  });

  return (
    <section
      {...getRootProps()}
      className={`rounded-2xl border-2 border-dashed p-16 shadow-sm transition cursor-pointer
      ${
        isDragActive
          ? "border-blue-500 bg-blue-50"
          : "border-slate-300 bg-white"
      }`}
    >
      <input {...getInputProps()} />

      <div className="text-center">

        <div className="text-6xl">
          📄
        </div>

        <h2 className="mt-6 text-2xl font-semibold">
          Upload CSV
        </h2>

        <p className="mt-3 text-slate-500">
          Drag & Drop your CSV here
        </p>

        <p className="mt-2 text-slate-400">
          or click to browse
        </p>

        {selectedFile && (
          <div className="mt-8 rounded-lg bg-green-100 p-4 text-green-700">
            Selected File:
            <br />
            <strong>{selectedFile.name}</strong>
          </div>
        )}
      </div>
    </section>
  );
}