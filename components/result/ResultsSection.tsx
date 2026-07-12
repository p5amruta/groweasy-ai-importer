"use client";

import { useMemo, useState } from "react";

import {
  CheckCircle2,
  Database,
  FileCheck,
  FileX,
  AlertTriangle,
  Search,
} from "lucide-react";

interface Props {
  result: any;
  onImportAnother: () => void;
}

export default function ResultsSection({
  result,
  onImportAnother,
}: Props) {
  const [search, setSearch] = useState("");

  const records = result?.records || [];

  const filteredRecords = useMemo(() => {
    if (!search.trim()) return records;

    return records.filter((record: any) =>
      Object.values(record)
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase())
    );
  }, [records, search]);

  const stats = [
    {
      title: "Parsed",
      value: result?.totalParsed || 0,
      icon: Database,
      color: "text-blue-600",
      bg: "bg-blue-50 dark:bg-blue-950/40",
    },
    {
      title: "Imported",
      value: result?.totalImported || 0,
      icon: FileCheck,
      color: "text-green-600",
      bg: "bg-green-50 dark:bg-green-950/40",
    },
    {
      title: "Skipped",
      value: result?.totalSkipped || 0,
      icon: FileX,
      color: "text-orange-500",
      bg: "bg-orange-50 dark:bg-orange-950/40",
    },
    {
      title: "Failed",
      value: result?.failedBatches || 0,
      icon: AlertTriangle,
      color: "text-red-500",
      bg: "bg-red-50 dark:bg-red-950/40",
    },
  ];

  function getStatusBadge(status: string) {
    switch (status) {
      case "GOOD_LEAD_FOLLOW_UP":
        return (
          <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
            Good Lead
          </span>
        );

      case "SALE_DONE":
        return (
          <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            Sale Done
          </span>
        );

      case "BAD_LEAD":
        return (
          <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
            Bad Lead
          </span>
        );

      case "DID_NOT_CONNECT":
        return (
          <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-yellow-700">
            Didn't Connect
          </span>
        );

      default:
        return (
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            Unknown
          </span>
        );
    }
  }

  function getSourceBadge(source: string) {
    switch (source) {
      case "eden_park":
        return (
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
            Eden Park
          </span>
        );

      case "meridian_tower":
        return (
          <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
            Meridian Tower
          </span>
        );

      case "leads_on_demand":
        return (
          <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-700">
            Leads On Demand
          </span>
        );

      case "varah_swamy":
        return (
          <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">
            Varah Swamy
          </span>
        );

      case "sarjapur_plots":
        return (
          <span className="rounded-full bg-pink-100 px-3 py-1 text-xs font-semibold text-pink-700">
            Sarjapur Plots
          </span>
        );

      default:
        return (
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            Unknown
          </span>
        );
    }
  }

  return (
    <div className="mx-auto mt-8 max-w-7xl space-y-8">

      {/* Success Banner */}

      <div className="flex items-center justify-between rounded-2xl border border-green-200 bg-green-50 p-6 dark:border-green-800 dark:bg-green-950/30">

        <div className="flex items-center gap-4">

          <div className="rounded-full bg-green-600 p-3">
            <CheckCircle2 className="text-white" size={26} />
          </div>

          <div>

            <h2 className="text-2xl font-bold dark:text-white">
              Import Completed
            </h2>

            <p className="mt-1 text-slate-600 dark:text-slate-400">
              Your CSV has been successfully processed and converted into CRM records.
            </p>

          </div>

        </div>

        <span className="rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white">
          Success
        </span>

      </div>

      {/* Stats */}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between">

                <div>

                  <p className="text-sm text-slate-500">
                    {item.title}
                  </p>

                  <h3 className="mt-3 text-3xl font-bold dark:text-white">
                    {item.value}
                  </h3>

                </div>

                <div className={`rounded-xl p-3 ${item.bg}`}>
                  <Icon className={item.color} size={28} />
                </div>

              </div>
            </div>
          );
        })}

      </div>

      {/* Table Header */}

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">

        <div className="flex flex-col gap-4 border-b border-slate-200 p-6 md:flex-row md:items-center md:justify-between dark:border-slate-800">

          <div>

            <h3 className="text-xl font-bold dark:text-white">
              Imported CRM Records
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Showing {filteredRecords.length} imported records
            </p>

          </div>

          <div className="relative w-full md:w-80">

            <Search
              className="absolute left-3 top-3 text-slate-400"
              size={18}
            />

            <input
              type="text"
              placeholder="Search records..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pl-10 pr-4 outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
            />

          </div>

        </div>

        {/* TABLE WILL CONTINUE IN PART 2 */}
        <div className="overflow-x-auto">

  <table className="min-w-full">

    <thead className="bg-slate-100 dark:bg-slate-800">

      <tr>

        <th className="px-6 py-4 text-left text-sm font-semibold">
          Name
        </th>

        <th className="px-6 py-4 text-left text-sm font-semibold">
          Email
        </th>

        <th className="px-6 py-4 text-left text-sm font-semibold">
          Mobile
        </th>

        <th className="px-6 py-4 text-left text-sm font-semibold">
          CRM Status
        </th>

        <th className="px-6 py-4 text-left text-sm font-semibold">
          Data Source
        </th>

      </tr>

    </thead>

    <tbody>

      {filteredRecords.length === 0 ? (

        <tr>

          <td
            colSpan={5}
            className="py-12 text-center text-slate-500"
          >
            No Records Found
          </td>

        </tr>

      ) : (

        filteredRecords.slice(0, 10).map((record: any, index: number) => (

          <tr
            key={index}
            className="border-t transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/40"
          >

            <td className="px-6 py-5 font-medium dark:text-white">
              {record.name || "-"}
            </td>

            <td className="px-6 py-5">
              {record.email || "-"}
            </td>

            <td className="px-6 py-5">
              {record.mobile_without_country_code || "-"}
            </td>

            <td className="px-6 py-5">
              {getStatusBadge(record.crm_status)}
            </td>

            <td className="px-6 py-5">
              {getSourceBadge(record.data_source)}
            </td>

          </tr>

        ))

      )}

    </tbody>

  </table>

</div>

</div>

{/* Bottom Buttons */}

<div className="flex flex-wrap justify-end gap-4">

  <button
    onClick={() => {
      const blob = new Blob(
        [JSON.stringify(records, null, 2)],
        {
          type: "application/json",
        }
      );

      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");

      a.href = url;

      a.download = "crm_records.json";

      a.click();

      URL.revokeObjectURL(url);
    }}
    className="rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:hover:bg-slate-800"
  >
    Download JSON
  </button>

  <button
    onClick={() => {
      if (records.length === 0) return;

      const headers = Object.keys(records[0]);

      const csvRows = [
        headers.join(","),
        ...records.map((row: any) =>
          headers
            .map((field) =>
              `"${String(row[field] ?? "").replace(/"/g, '""')}"`
            )
            .join(",")
        ),
      ];

      const blob = new Blob(
        [csvRows.join("\n")],
        {
          type: "text/csv",
        }
      );

      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");

      a.href = url;

      a.download = "crm_records.csv";

      a.click();

      URL.revokeObjectURL(url);
    }}
    className="rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
  >
    Download CSV
  </button>

  <button
    onClick={onImportAnother}
    className="rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
  >
    Import Another File
  </button>

</div>

</div>
);
}