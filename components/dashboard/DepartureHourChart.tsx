"use client";

import React, { useEffect, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartCard } from "./ChartCard";
import { fetchApi } from "@/lib/api";
import type { DepartureHourPoint } from "@/lib/types";

export const DepartureHourChart: React.FC = () => {
  const [data, setData] = useState<DepartureHourPoint[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchApi<DepartureHourPoint[]>(
        "/charts/departure-hour"
      );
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
      title="Departure Hours Distribution"
      subtitle="Flight schedules by departure time of day"
      loading={loading}
      error={error}
      onRetry={loadData}
    >
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data || []}>
          <defs>
            <linearGradient id="colorHour" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis
            dataKey="hour"
            stroke="#CBD5E1"
            style={{ fontSize: "12px", fill: "#475569" }}
            label={{ value: "Hour of Day", position: "insideBottomRight", offset: -5, fill: "#64748B" }}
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
            labelFormatter={(label) => `Hour ${label}`}
          />
          <Area
            type="monotone"
            dataKey="flights"
            stroke="#10B981"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorHour)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};
