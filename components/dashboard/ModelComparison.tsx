"use client";

import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { ChartCard } from "./ChartCard";
import { fetchApi } from "@/lib/api";
import type { ModelComparison as ModelComparisonType } from "@/lib/types";

export const ModelComparison: React.FC = () => {
  const [data, setData] = useState<ModelComparisonType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchApi<ModelComparisonType>("/models/comparison");
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading || !data) {
    return (
      <ChartCard
        title="Model Comparison"
        subtitle="Performance metrics across all three models"
        loading={loading}
        error={error}
        onRetry={loadData}
      >
        <div />
      </ChartCard>
    );
  }

  const metricsForChart = data.models.map((m) => ({
    model: m.model,
    MAE: m.mae,
    RMSE: m.rmse,
  }));

  const r2Chart = data.models.map((m) => ({
    model: m.model,
    "R²": m.r2,
  }));

  return (
    <div className="space-y-8">
      {/* MAE / RMSE Comparison */}
      <ChartCard
        title="Model Comparison - Error Metrics"
        subtitle="MAE and RMSE across all three models (lower is better)"
      >
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={metricsForChart}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="model" stroke="#CBD5E1" style={{ fontSize: "12px", fill: "#475569" }} />
            <YAxis stroke="#CBD5E1" style={{ fontSize: "12px", fill: "#475569" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
              labelStyle={{ color: "#1E293B", fontWeight: 600 }}
              itemStyle={{ color: "#475569" }}
              formatter={(value: number) => value.toFixed(2)}
            />
            <Legend wrapperStyle={{ color: "#475569" }} />
            <Bar dataKey="MAE" fill="#3B82F6" radius={[8, 8, 0, 0]} />
            <Bar dataKey="RMSE" fill="#EF4444" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* R² Comparison */}
      <ChartCard
        title="Model Comparison - R² Score"
        subtitle="Coefficient of determination (higher is better)"
      >
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={r2Chart}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="model" stroke="#CBD5E1" style={{ fontSize: "12px", fill: "#475569" }} />
            <YAxis stroke="#CBD5E1" style={{ fontSize: "12px", fill: "#475569" }} />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
              labelStyle={{ color: "#1E293B", fontWeight: 600 }}
              itemStyle={{ color: "#475569" }}
              formatter={(value: number) => value.toFixed(4)}
            />
            <Bar dataKey="R²" fill="#10B981" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Metrics Table */}
      <ChartCard title="Complete Metrics Summary" subtitle="All models at a glance">
        <div className="rounded-lg border border-slate-200 overflow-hidden">
          <div className="bg-slate-100 grid grid-cols-5 gap-4 px-6 py-4">
            <div className="text-xs font-semibold text-slate-900">Model</div>
            <div className="text-xs font-semibold text-slate-900 text-right">MAE</div>
            <div className="text-xs font-semibold text-slate-900 text-right">RMSE</div>
            <div className="text-xs font-semibold text-slate-900 text-right">R²</div>
            <div className="text-xs font-semibold text-slate-900 text-right">MAPE</div>
          </div>
          {data.models.map((model) => (
            <div
              key={model.model}
              className={`grid grid-cols-5 gap-4 px-6 py-4 border-t border-slate-200 text-sm ${
                model.model === data.best_model ? "bg-indigo-50" : "bg-white"
              }`}
            >
              <div className="font-semibold text-slate-900 flex items-center gap-2">
                {model.model}
                {model.model === data.best_model && (
                  <span className="inline-block bg-indigo-600 text-white text-xs px-2 py-1 rounded">
                    Best
                  </span>
                )}
              </div>
              <div className="text-slate-700 text-right font-mono">
                {model.mae.toFixed(2)}
              </div>
              <div className="text-slate-700 text-right font-mono">
                {model.rmse.toFixed(2)}
              </div>
              <div className="text-slate-700 text-right font-mono">
                {model.r2.toFixed(4)}
              </div>
              <div className="text-slate-700 text-right font-mono">
                {model.mape.toFixed(2)}%
              </div>
            </div>
          ))}
        </div>
      </ChartCard>
    </div>
  );
};
