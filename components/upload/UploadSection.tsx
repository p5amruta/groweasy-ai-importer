"use client";

import DropZone from "./DropZone";

interface UploadSectionProps {
  file: File | null;
  onFileSelect: (file: File) => void;
}

export default function UploadSection({
  file,
  onFileSelect,
}: UploadSectionProps) {
  return (
    <section className="mt-8 space-y-6">
      <DropZone onFileSelect={onFileSelect} />
    </section>
  );
}