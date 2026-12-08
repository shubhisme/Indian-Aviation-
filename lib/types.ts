// API Response Types

export interface HealthResponse {
  status: "ok" | "error";
}

export interface KPIOverview {
  total_flight_operations: number;
  schedule_records: number;
  unique_airlines: number;
  unique_routes: number;
  unique_airports: number;
  avg_duration_minutes: number;
  date_range_start: string;
  date_range_end: string;
  last_updated_date: string;
  rows_removed_preprocessing: number;
}

export interface PreprocessingStep {
  step: string;
  rows_remaining: number;
}

export interface PreprocessingReport {
  steps: PreprocessingStep[];
}

export interface MonthlyTrendPoint {
  date: string; // "2020-01"
  flights: number;
}

export interface YearlyTrendPoint {
  year: number;
  flights: number;
}

export interface MonthlyTrendResponse {
  monthly: MonthlyTrendPoint[];
  yearly: YearlyTrendPoint[];
}

export interface TopRoutePoint {
  route: string;
  flights: number;
}

export interface AirlinePoint {
  airline: string;
  flights: number;
  share_pct: number;
}

export interface DayOfWeekPoint {
  day: string;
  flights: number;
}

export interface DepartureHourPoint {
  hour: number;
  flights: number;
}

export interface AirportPoint {
  airport: string;
  flights: number;
}

export interface DurationBin {
  min_minutes: number;
  max_minutes: number;
  count: number;
}

export interface DurationDistribution {
  bins: DurationBin[];
}

export interface ModelMetrics {
  mae: number;
  rmse: number;
  r2: number;
  mape: number;
}

export interface ActualVsPredictedPoint {
  date: string;
  actual: number | null;
  predicted: number;
}

export interface ScatterPoint {
  actual: number;
  predicted: number;
}

export interface FeatureCoefficient {
  feature: string;
  value: number;
}

export interface ResidualPoint {
  predicted: number;
  residual: number;
}

export interface LinearRegressionOutput {
  metrics: ModelMetrics;
  actual_vs_predicted: ActualVsPredictedPoint[];
  forecast_2026: ActualVsPredictedPoint[];
  scatter: ScatterPoint[];
  coefficients: FeatureCoefficient[];
  residuals: ResidualPoint[];
}

export interface TreeInfo {
  depth: number;
  n_leaves: number;
}

export interface DecisionTreeOutput {
  metrics: ModelMetrics;
  actual_vs_predicted: ActualVsPredictedPoint[];
  forecast_2026: ActualVsPredictedPoint[];
  scatter: ScatterPoint[];
  feature_importance: FeatureCoefficient[];
  tree_info: TreeInfo;
}

export interface ForestInfo {
  n_estimators: number;
  max_depth: number;
}

export interface RandomForestOutput {
  metrics: ModelMetrics;
  actual_vs_predicted: ActualVsPredictedPoint[];
  forecast_2026: ActualVsPredictedPoint[];
  scatter: ScatterPoint[];
  feature_importance: FeatureCoefficient[];
  forest_info: ForestInfo;
}

export interface ModelComparison {
  models: Array<{
    model: string;
    mae: number;
    rmse: number;
    r2: number;
    mape: number;
  }>;
  best_model: string;
}

export interface RouteListResponse {
  routes: string[];
}
