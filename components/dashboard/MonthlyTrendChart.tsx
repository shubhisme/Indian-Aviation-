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
import type { MonthlyTrendResponse } from "@/lib/types";

export const MonthlyTrendChart: React.FC = () => {
  const [data, setData] = useState<MonthlyTrendResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await fetchApi<MonthlyTrendResponse>("/charts/monthly-trend");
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
      title="Monthly Flight Operations Trend"
      subtitle="Total flight operations per month, 2020–2025"
      loading={loading}
      error={error}
      onRetry={loadData}
    >
      <div className="space-y-8">
        {/* Area Chart */}
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart 
              data={data?.monthly || []}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorFlights" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" strokeWidth={1} />
              <XAxis
                dataKey="date"
                stroke="#64748B"
                tick={{ fill: '#475569', fontSize: 12 }}
                tickLine={{ stroke: '#CBD5E1' }}
                axisLine={{ stroke: '#CBD5E1' }}
              />
              <YAxis
                stroke="#64748B"
                tick={{ fill: '#475569', fontSize: 12 }}
                tickLine={{ stroke: '#CBD5E1' }}
                axisLine={{ stroke: '#CBD5E1' }}
                tickFormatter={(value) => value.toLocaleString('en-IN')}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  border: '1px solid #E2E8F0',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                }}
                labelStyle={{ color: '#0F172A', fontWeight: 600 }}
                itemStyle={{ color: '#475569' }}
                formatter={(value: number) => [value.toLocaleString("en-IN"), 'Flights']}
              />
              <Area
                type="monotone"
                dataKey="flights"
                stroke="#4f46e5"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorFlights)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* YoY Summary */}
        {data?.yearly && (
          <div>
            <h4 className="text-sm font-semibold text-slate-900 mb-4">
              Year-over-Year Summary
            </h4>
            <div className="rounded-lg border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 grid grid-cols-2 gap-4 px-4 py-3 border-b border-slate-200">
                <div className="text-xs font-semibold text-slate-700 uppercase tracking-wide">Year</div>
                <div className="text-xs font-semibold text-slate-700 uppercase tracking-wide text-right">
                  Operations
                </div>
              </div>
              {data.yearly.map((item) => (
                <div
                  key={item.year}
                  className="grid grid-cols-2 gap-4 px-4 py-3 border-b border-slate-100 last:border-b-0 text-sm hover:bg-slate-50 transition-colors"
                >
                  <div className="text-slate-900 font-medium">{item.year}</div>
                  <div className="text-right font-mono text-slate-900">
                    {item.flights.toLocaleString("en-IN")}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </ChartCard>
  );
};
