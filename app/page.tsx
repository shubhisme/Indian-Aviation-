"use client";

import React, { useEffect, useState, useCallback } from "react";
import { Header } from "@/components/dashboard/Header";
import { KpiCards } from "@/components/dashboard/KpiCards";
import { MonthlyTrendChart } from "@/components/dashboard/MonthlyTrendChart";
import { TopRoutesChart } from "@/components/dashboard/TopRoutesChart";
import { AirlinesChart } from "@/components/dashboard/AirlinesChart";
import { DayOfWeekChart } from "@/components/dashboard/DayOfWeekChart";
import { DepartureHourChart } from "@/components/dashboard/DepartureHourChart";
import { TopAirportsChart } from "@/components/dashboard/TopAirportsChart";
import { DurationChart } from "@/components/dashboard/DurationChart";
import { RouteSelector } from "@/components/dashboard/RouteSelector";
import { ModelSection } from "@/components/dashboard/ModelSection";
import { ModelComparison } from "@/components/dashboard/ModelComparison";
import { ChartCard } from "@/components/dashboard/ChartCard";
import { fetchApi } from "@/lib/api";
import type {
  KPIOverview,
  PreprocessingReport,
  LinearRegressionOutput,
  DecisionTreeOutput,
  RandomForestOutput,
} from "@/lib/types";

export default function Dashboard() {
  const [overview, setOverview] = useState<KPIOverview | null>(null);
  const [preprocessingReport, setPreprocessingReport] =
    useState<PreprocessingReport | null>(null);
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);
  const [linearRegression, setLinearRegression] =
    useState<LinearRegressionOutput | null>(null);
  const [decisionTree, setDecisionTree] = useState<DecisionTreeOutput | null>(null);
  const [randomForest, setRandomForest] = useState<RandomForestOutput | null>(
    null
  );

  const [overviewLoading, setOverviewLoading] = useState(true);
  const [modelsLoading, setModelsLoading] = useState(false);

  // Load overview and preprocessing report
  useEffect(() => {
    const loadInitial = async () => {
      try {
        const [overviewData, reportData] = await Promise.all([
          fetchApi<KPIOverview>("/overview"),
          fetchApi<PreprocessingReport>("/preprocessing-report"),
        ]);
        setOverview(overviewData);
        setPreprocessingReport(reportData);
      } catch (err) {
        console.error("Failed to load initial data:", err);
      } finally {
        setOverviewLoading(false);
      }
    };

    loadInitial();
  }, []);

  // Load models when route changes
  const loadModels = useCallback(async (route: string | null) => {
    setModelsLoading(true);
    try {
      const path = route ? `?route=${encodeURIComponent(route)}` : "";
      const [lr, dt, rf] = await Promise.all([
        fetchApi<LinearRegressionOutput>(`/models/linear-regression${path}`),
        fetchApi<DecisionTreeOutput>(`/models/decision-tree${path}`),
        fetchApi<RandomForestOutput>(`/models/random-forest${path}`),
      ]);
      setLinearRegression(lr);
      setDecisionTree(dt);
      setRandomForest(rf);
    } catch (err) {
      console.error("Failed to load models:", err);
    } finally {
      setModelsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadModels(selectedRoute);
  }, [selectedRoute, loadModels]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <Header />

      <div className="w-full py-6">
        {/* KPI Cards Section - Full Width */}
        <section className="bg-white border-b border-slate-200 py-50">
          <div className="max-w-[1600px] mx-auto px-8">
            <KpiCards
              overview={overview}
              preprocessingReport={preprocessingReport}
              loading={overviewLoading}
            />
          </div>
        </section>

        {/* Data Insights Section */}
        <section className="py-16">
          <div className="max-w-[1600px] mx-auto px-8 space-y-10">
            <div className="mb-10">
              <h2 className="text-3xl font-bold text-slate-900 mb-3">
                Data Insights
              </h2>
              <p className="text-lg text-slate-600">
                Comprehensive analysis of flight schedules and operations
              </p>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
              <MonthlyTrendChart />
              <TopRoutesChart />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
              <AirlinesChart />
              <DayOfWeekChart />
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
              <DepartureHourChart />
              <TopAirportsChart />
            </div>

            <div className="grid grid-cols-1 gap-10">
              <DurationChart />
            </div>
          </div>
        </section>

        {/* Predictive Models Section */}
        <section className="bg-gradient-to-b from-white to-slate-50 py-16 border-t border-slate-200">
          <div className="max-w-[1600px] mx-auto px-8 space-y-10">
            <div className="mb-10">
              <h2 className="text-3xl font-bold text-slate-900 mb-3">
                Predictive Models & Forecasting
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                AI-powered predictions for flight operations through 2026
              </p>

              <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-indigo-600 flex items-center justify-center">
                    <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">Machine Learning Methodology</h3>
                    <p className="text-slate-700 leading-relaxed">
                      Three supervised learning models (Linear Regression, Decision Tree, Random Forest) trained on 2020–2024 historical data 
                      to predict monthly flight operations per route. Models use temporal features, seasonality patterns, and route-specific characteristics.
                      <span className="inline-block mt-2 font-semibold text-indigo-700">Training: 2020-2024 • Test: 2025 • Forecast: 2026</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Route Selector */}
            <RouteSelector
              value={selectedRoute}
              onChange={setSelectedRoute}
              loading={modelsLoading}
            />

            {/* Model Sections */}
            {linearRegression && (
              <div className="mt-10">
                <ModelSection
                  title="Linear Regression"
                  color="blue"
                  metrics={linearRegression.metrics}
                  actualVsPredicted={linearRegression.actual_vs_predicted}
                  scatter={linearRegression.scatter}
                  features={linearRegression.coefficients}
                  residuals={linearRegression.residuals}
                />
              </div>
            )}

            {decisionTree && (
              <div className="mt-10">
                <ModelSection
                  title="Decision Tree"
                  color="emerald"
                  metrics={decisionTree.metrics}
                  actualVsPredicted={decisionTree.actual_vs_predicted}
                  scatter={decisionTree.scatter}
                  features={decisionTree.feature_importance}
                  treeInfo={decisionTree.tree_info}
                />
              </div>
            )}

            {randomForest && (
              <div className="mt-10">
                <ModelSection
                  title="Random Forest"
                  color="amber"
                  metrics={randomForest.metrics}
                  actualVsPredicted={randomForest.actual_vs_predicted}
                  scatter={randomForest.scatter}
                  features={randomForest.feature_importance}
                  forestInfo={randomForest.forest_info}
                />
              </div>
            )}

            {/* Model Comparison */}
            <div className="mt-10">
              <ModelComparison />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-slate-900 text-slate-400 py-16">
          <div className="max-w-[1600px] mx-auto px-8 text-center">
            <p className="text-sm">
              Data sourced from Kaggle Indian Aviation Dataset • Powered by Python FastAPI & Next.js
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Machine Learning Models: Linear Regression, Decision Tree, Random Forest
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
