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
import type { TopRoutePoint } from "@/lib/types";

export const TopRoutesChart: React.FC = () => {
  const [data, setData] = useState<TopRoutePoint[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchApi<TopRoutePoint[]>("/charts/top-routes?limit=10");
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
      title="Top 10 Routes by Operations"
      subtitle="Most frequently operated domestic routes"
      loading={loading}
      error={error}
      onRetry={loadData}
    >
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data || []} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
          <XAxis type="number" stroke="#CBD5E1" style={{ fontSize: "12px", fill: "#475569" }} />
          <YAxis
            dataKey="route"
            type="category"
            stroke="#CBD5E1"
            style={{ fontSize: "12px", fill: "#475569" }}
            width={80}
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
          <Bar
            dataKey="flights"
            fill="#4F46E5"
            radius={[0, 8, 8, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </ChartCard>
  );
};
