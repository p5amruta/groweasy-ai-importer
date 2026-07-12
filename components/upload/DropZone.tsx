"use client";

import { useDropzone } from "react-dropzone";
import { UploadCloud } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

interface Props {
  onFileSelect: (file: File) => void;
}

export default function DropZone({ onFileSelect }: Props) {
  const onDrop = (acceptedFiles: File[]) => {
    if (!acceptedFiles.length) return;

    const file = acceptedFiles[0];

    if (file.size > 10 * 1024 * 1024) {
      toast.error("Maximum file size is 10 MB.");
      return;
    }

    toast.success(`${file.name} uploaded successfully.`);
    onFileSelect(file);
  };

  const {
    getRootProps,
    getInputProps,
    isDragActive,
    open,
  } = useDropzone({
    accept: {
      "text/csv": [".csv"],
    },
    multiple: false,
    noClick: true,
    onDrop,
    onDropRejected() {
      toast.error("Only CSV (.csv) files are allowed.");
    },
  });

  return (
    <div {...getRootProps()}>

      <input {...getInputProps()} />

      <motion.div
        whileHover={{ scale: 1.01 }}
        transition={{ duration: 0.25 }}
        className={`
          relative
          mx-auto
          w-full
          max-w-4xl
          overflow-hidden
          rounded-[32px]
          border-2
          border-dashed
          px-12
          py-6
          transition-all
          duration-300

          ${
            isDragActive
              ? "border-blue-500 bg-blue-50 shadow-2xl dark:bg-blue-950/30"
              : "border-slate-300 bg-white/80 backdrop-blur-xl hover:border-blue-500 hover:shadow-2xl dark:border-slate-700 dark:bg-slate-900/70"
          }
        `}
      >
        {/* Background Glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-indigo-500/5" />

        <div className="relative z-10 flex flex-col items-center text-center">

          <motion.div
            animate={{
              scale: isDragActive ? 1.08 : 1,
              rotate: isDragActive ? 5 : 0,
            }}
            transition={{ duration: 0.25 }}
            className="rounded-full bg-blue-100 p-4 dark:bg-blue-900/30"
          >
            <UploadCloud
              size={30}
              className="text-blue-600 dark:text-blue-400"
            />
          </motion.div>

          <h2 className="mt-4 text-xl font-bold text-slate-900 dark:text-white">
            Upload CSV File
          </h2>

          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Drag & Drop your CSV here
          </p>

          <p className="text-sm text-slate-400 dark:text-slate-500">
            or browse from your computer
          </p>

          <button
            type="button"
            onClick={open}
            className="mt-5 rounded-xl bg-blue-600 px-6 py-2.5 font-semibold text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-lg"
          >
            Browse Files
          </button>

          <div className="mt-3 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            CSV only • Maximum 10 MB
          </div>

        </div>
      </motion.div>

    </div>
  );
}