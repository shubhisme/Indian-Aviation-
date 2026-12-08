"use client";

import React, { useEffect, useState } from "react";
import { fetchApi } from "@/lib/api";
import type { HealthResponse } from "@/lib/types";

export const Header: React.FC = () => {
  const [status, setStatus] = useState<"loading" | "online" | "offline">("loading");

  useEffect(() => {
    const checkHealth = async () => {
      try {
        await fetchApi<HealthResponse>("/health");
        setStatus("online");
      } catch {
        setStatus("offline");
      }
    };

    checkHealth();
    const interval = setInterval(checkHealth, 10000);
    return () => clearInterval(interval);
  }, []);

  const statusConfig = {
    online: { color: "bg-emerald-500", text: "API Online", ring: "ring-emerald-500/20" },
    offline: { color: "bg-red-500", text: "API Offline", ring: "ring-red-500/20" },
    loading: { color: "bg-amber-500", text: "Checking...", ring: "ring-amber-500/20" },
  };

  const config = statusConfig[status];

  return (
    <div className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto px-8 py-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              India Aviation Analytics
            </h1>
            <p className="text-slate-600 mt-1 text-sm">
              Domestic Flight Schedules • 2020–2025 • ML Forecasting
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-lg border border-slate-200">
            <div className={`w-2 h-2 rounded-full ${config.color} ${config.ring} ring-4 ${status === 'loading' ? 'animate-pulse' : ''}`} />
            <span className="text-sm font-medium text-slate-700">{config.text}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
