"use client";

import React, { useState } from "react";
import { KPIOverview, PreprocessingReport } from "@/lib/types";

interface KpiCardsProps {
  overview: KPIOverview | null;
  preprocessingReport: PreprocessingReport | null;
  loading?: boolean;
}

export const KpiCards: React.FC<KpiCardsProps> = ({
  overview,
  preprocessingReport,
  loading,
}) => {
  const [showPreprocessing, setShowPreprocessing] = useState(false);

  if (loading || !overview) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(7)].map((_, i) => (
          <div key={i} className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl border border-slate-200 p-6 h-32 animate-pulse">
            <div className="h-3 bg-slate-300 rounded w-3/4 mb-4"></div>
            <div className="h-8 bg-slate-300 rounded w-1/2"></div>
          </div>
        ))}
      </div>
    );
  }

  const kpis = [
    {
      label: "Total Flight Operations",
      value: overview.total_flight_operations.toLocaleString("en-IN"),
      icon: "✈️",
      color: "indigo",
    },
    {
      label: "Schedule Records",
      value: overview.schedule_records.toLocaleString("en-IN"),
      icon: "📋",
      color: "blue",
    },
    {
      label: "Airlines",
      value: overview.unique_airlines.toLocaleString("en-IN"),
      icon: "🏢",
      color: "cyan",
    },
    {
      label: "Routes",
      value: overview.unique_routes.toLocaleString("en-IN"),
      icon: "🗺️",
      color: "emerald",
    },
    {
      label: "Airports",
      value: overview.unique_airports.toLocaleString("en-IN"),
      icon: "🛫",
      color: "amber",
    },
    {
      label: "Avg Duration",
      value: `${Math.round(overview.avg_duration_minutes)} min`,
      icon: "⏱️",
      color: "violet",
    },
    {
      label: "Data Coverage",
      value: `${overview.date_range_start} to ${overview.date_range_end}`,
      icon: "📅",
      color: "slate",
    },
  ];

  const colorClasses: Record<string, string> = {
    indigo: "from-indigo-50 to-indigo-100 border-indigo-200",
    blue: "from-blue-50 to-blue-100 border-blue-200",
    cyan: "from-cyan-50 to-cyan-100 border-cyan-200",
    emerald: "from-emerald-50 to-emerald-100 border-emerald-200",
    amber: "from-amber-50 to-amber-100 border-amber-200",
    violet: "from-violet-50 to-violet-100 border-violet-200",
    slate: "from-slate-50 to-slate-100 border-slate-200",
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className={`rounded-xl border bg-gradient-to-br ${colorClasses[kpi.color]} p-6 shadow-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-1`}
          >
            <div className="flex items-start justify-between mb-3">
              <p className="text-xs font-bold text-slate-700 uppercase tracking-wider">{kpi.label}</p>
              <span className="text-2xl">{kpi.icon}</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">{kpi.value}</p>
          </div>
        ))}
      </div>

      {/* Preprocessing Report Card */}
      <button
        onClick={() => setShowPreprocessing(!showPreprocessing)}
        className="w-full rounded-xl border border-slate-200 bg-white p-8 hover:shadow-sm transition-all duration-200 text-left"
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Rows Removed in Preprocessing</p>
            <p className="text-2xl font-bold text-red-600 mt-2">
              {overview.rows_removed_preprocessing.toLocaleString("en-IN")}
            </p>
            <p className="text-xs text-slate-500 mt-2">Click to see detailed steps</p>
          </div>
          <svg 
            className={`w-5 h-5 text-slate-400 transition-transform ${showPreprocessing ? 'rotate-180' : ''}`}
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>

      {showPreprocessing && preprocessingReport && (
        <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-sm">
          <h4 className="text-sm font-semibold text-slate-900 mb-6">
            Preprocessing Steps
          </h4>
          <div className="space-y-1">
            {preprocessingReport.steps.map((step, idx) => (
              <div key={idx} className="flex justify-between text-sm py-3 border-b border-slate-100 last:border-b-0">
                <span className="text-slate-700">{step.step}</span>
                <span className="font-mono font-semibold text-slate-900">
                  {step.rows_remaining.toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
