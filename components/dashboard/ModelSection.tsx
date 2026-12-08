"use client";

import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ChartCard } from "./ChartCard";

interface ModelMetrics {
  mae: number;
  rmse: number;
  r2: number;
  mape: number;
}

interface ActualVsPredictedPoint {
  date: string;
  actual: number | null;
  predicted: number;
}

interface ScatterPoint {
  actual: number;
  predicted: number;
}

interface FeatureCoefficient {
  feature: string;
  value: number;
}

interface ResidualPoint {
  predicted: number;
  residual: number;
}

interface ModelSectionProps {
  title: string;
  color: "blue" | "emerald" | "amber";
  metrics: ModelMetrics;
  actualVsPredicted: ActualVsPredictedPoint[];
  scatter: ScatterPoint[];
  features: FeatureCoefficient[];
  residuals?: ResidualPoint[];
  treeInfo?: { depth: number; n_leaves: number };
  forestInfo?: { n_estimators: number; max_depth: number };
  loading?: boolean;
}

const colorMap = {
  blue: { hex: "#3B82F6", bg: "bg-blue-50", border: "border-blue-200" },
  emerald: { hex: "#10B981", bg: "bg-emerald-50", border: "border-emerald-200" },
  amber: { hex: "#F59E0B", bg: "bg-amber-50", border: "border-amber-200" },
};

export const ModelSection: React.FC<ModelSectionProps> = ({
  title,
  color,
  metrics,
  actualVsPredicted,
  scatter,
  features,
  residuals,
  treeInfo,
  forestInfo,
}) => {
  const colorConfig = colorMap[color];

  return (
    <div className="space-y-8">
      {/* Header with Metrics */}
      <div className={`rounded-2xl border ${colorConfig.border} ${colorConfig.bg} p-8 shadow-sm`}>
        <h3 className="text-lg font-semibold text-slate-900 mb-6">{title}</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-slate-600 uppercase tracking-wide font-medium">MAE</p>
            <p className="text-xl font-bold text-slate-900 mt-1">
              {metrics.mae.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-600 uppercase tracking-wide font-medium">RMSE</p>
            <p className="text-xl font-bold text-slate-900 mt-1">
              {metrics.rmse.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-600 uppercase tracking-wide font-medium">R²</p>
            <p className="text-xl font-bold text-slate-900 mt-1">
              {metrics.r2.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-600 uppercase tracking-wide font-medium">MAPE</p>
            <p className="text-xl font-bold text-slate-900 mt-1">
              {metrics.mape.toFixed(2)}%
            </p>
          </div>
        </div>

        {/* Model-Specific Info */}
        {treeInfo && (
          <div className="text-xs text-slate-600 mt-4 pt-4 border-t border-slate-200">
            Tree depth: {treeInfo.depth} | Leaves: {treeInfo.n_leaves}
          </div>
        )}
        {forestInfo && (
          <div className="text-xs text-slate-600 mt-4 pt-4 border-t border-slate-200">
            Trees: {forestInfo.n_estimators} | Max depth: {forestInfo.max_depth}
          </div>
        )}
      </div>

      {/* Actual vs Predicted Line Chart with 2026 Forecast */}
      <ChartCard
        title={`${title} - Actual vs Predicted (with 2026 Forecast)`}
        subtitle="2025 test period with 2026 forecast as dashed line"
      >
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={actualVsPredicted}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis
              dataKey="date"
              stroke="#CBD5E1"
              style={{ fontSize: "12px", fill: "#475569" }}
            />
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
              formatter={(value: number | null) =>
                value !== null ? value.toLocaleString("en-IN") : "—"
              }
            />
            <Legend wrapperStyle={{ color: "#475569" }} />
            <Line
              type="monotone"
              dataKey="actual"
              stroke="#10B981"
              strokeWidth={2}
              dot={false}
              name="Actual"
            />
            <Line
              type="monotone"
              dataKey="predicted"
              stroke={colorConfig.hex}
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              name="Predicted / Forecast"
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Scatter Chart */}
      <ChartCard
        title={`${title} - Predicted vs Actual Scatter`}
        subtitle="Test set predictions vs actuals (sample of 500 points)"
      >
        <ResponsiveContainer width="100%" height={320}>
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis
              type="number"
              dataKey="actual"
              stroke="#CBD5E1"
              style={{ fontSize: "12px", fill: "#475569" }}
              label={{ value: "Actual", position: "insideBottomRight", offset: -5, fill: "#64748B" }}
            />
            <YAxis
              type="number"
              dataKey="predicted"
              stroke="#CBD5E1"
              style={{ fontSize: "12px", fill: "#475569" }}
              label={{ value: "Predicted", angle: -90, position: "insideLeft", fill: "#64748B" }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
              }}
              labelStyle={{ color: "#1E293B", fontWeight: 600 }}
              itemStyle={{ color: "#475569" }}
              formatter={(value: number) => value.toLocaleString("en-IN")}
            />
            <Scatter name="Predictions" data={scatter} fill={colorConfig.hex} />
          </ScatterChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Feature Importance / Coefficients */}
      <ChartCard
        title={`${title} - Feature Importance (Top 15)`}
        subtitle="Most influential features in the model"
      >
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={features} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis type="number" stroke="#CBD5E1" style={{ fontSize: "12px", fill: "#475569" }} />
            <YAxis
              dataKey="feature"
              type="category"
              stroke="#CBD5E1"
              style={{ fontSize: "11px", fill: "#475569" }}
              width={120}
            />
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
            <Bar dataKey="value" fill={colorConfig.hex} radius={[0, 8, 8, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Residuals (Linear Regression Only) */}
      {residuals && residuals.length > 0 && (
        <ChartCard
          title={`${title} - Residuals`}
          subtitle="Prediction errors distribution"
        >
          <ResponsiveContainer width="100%" height={320}>
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis
                type="number"
                dataKey="predicted"
                stroke="#CBD5E1"
                style={{ fontSize: "12px", fill: "#475569" }}
                label={{
                  value: "Predicted Value",
                  position: "insideBottomRight",
                  offset: -5,
                  fill: "#64748B"
                }}
              />
              <YAxis
                type="number"
                dataKey="residual"
                stroke="#CBD5E1"
                style={{ fontSize: "12px", fill: "#475569" }}
                label={{ value: "Residual", angle: -90, position: "insideLeft", fill: "#64748B" }}
              />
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
              <Scatter name="Residuals" data={residuals} fill={colorConfig.hex} />
            </ScatterChart>
          </ResponsiveContainer>
        </ChartCard>
      )}
    </div>
  );
};
