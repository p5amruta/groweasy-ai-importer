import { Badge } from "@/components/ui/badge";

export default function UploadHeader() {
  return (
    <div className="mb-10 text-center">
      <Badge
        variant="secondary"
        className="rounded-full px-4 py-1 text-sm font-medium"
      >
        AI Powered
      </Badge>

      <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
        AI CSV Importer
      </h1>

      <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-500 md:text-lg">
        Upload CSV files from any platform and let AI intelligently
        map them into the GrowEasy CRM format.
      </p>
    </div>
  );
}