"use client";

import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ChartCard } from "./ChartCard";
import { fetchApi } from "@/lib/api";
import type { AirlinePoint } from "@/lib/types";

const COLORS = [
  "#4f46e5",
  "#0ea5e9",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#ec4899",
  "#14b8a6",
  "#f97316",
  "#6366f1",
];

export const AirlinesChart: React.FC = () => {
  const [data, setData] = useState<AirlinePoint[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchApi<AirlinePoint[]>("/charts/airlines?limit=10");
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

  return (
    <ChartCard
      title="Flight Operations by Airline"
      subtitle="Top 10 airlines by flight operations"
      loading={loading}
      error={error}
      onRetry={loadData}
    >
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data || []}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis
            dataKey="airline"
            stroke="#CBD5E1"
            style={{ fontSize: "12px", fill: "#475569" }}
            angle={-45}
            textAnchor="end"
            height={80}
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
            formatter={(value: number) => value.toLocaleString("en-IN")}
          />
          <Bar dataKey="flights" fill="#4F46E5" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};
