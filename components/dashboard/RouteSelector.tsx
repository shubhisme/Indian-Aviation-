"use client";

import React, { useEffect, useState } from "react";
import { fetchApi } from "@/lib/api";
import type { RouteListResponse } from "@/lib/types";

interface RouteSelectorProps {
  value: string | null;
  onChange: (route: string | null) => void;
  loading?: boolean;
}

export const RouteSelector: React.FC<RouteSelectorProps> = ({
  value,
  onChange,
  loading,
}) => {
  const [routes, setRoutes] = useState<string[]>([]);
  const [loadingRoutes, setLoadingRoutes] = useState(true);

  useEffect(() => {
    const loadRoutes = async () => {
      try {
        const result = await fetchApi<RouteListResponse>("/routes");
        setRoutes(result.routes);
      } catch {
        setRoutes([]);
      } finally {
        setLoadingRoutes(false);
      }
    };

    loadRoutes();
  }, []);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
      <label className="block text-sm font-semibold text-slate-900 mb-4">
        Select Route for Model Details
      </label>
      <select
        value={value || ""}
        onChange={(e) => onChange(e.target.value || null)}
        disabled={loading || loadingRoutes}
        className="w-full px-4 py-2 rounded-lg border border-slate-300 bg-white text-slate-900 disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        <option value="">All Routes (Total)</option>
        {routes.map((route) => (
          <option key={route} value={route}>
            {route}
          </option>
        ))}
      </select>
      <p className="text-xs text-slate-600 mt-2">
        Select a specific route to see detailed model predictions
      </p>
    </div>
  );
};
