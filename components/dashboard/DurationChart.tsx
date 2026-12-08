"use client";

import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartCard } from "./ChartCard";
import { fetchApi } from "@/lib/api";
import type { DurationDistribution } from "@/lib/types";

export const DurationChart: React.FC = () => {
  const [data, setData] = useState<{ label: string; count: number }[] | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchApi<DurationDistribution>(
        "/charts/duration-distribution"
      );
      const formatted = result.bins.map((bin) => ({
        label: `${bin.min_minutes}-${bin.max_minutes}m`,
        count: bin.count,
      }));
      setData(formatted);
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
      title="Flight Duration Distribution"
      subtitle="Histogram of flight durations in 30-minute bins"
      loading={loading}
      error={error}
      onRetry={loadData}
    >
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data || []}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis
            dataKey="label"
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
          <Bar dataKey="count" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};
