import logging
import logging
from contextlib import asynccontextmanager
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from preprocessing import load_and_clean
from analytics import (
    get_overview_kpis,
    get_preprocessing_report,
    get_monthly_trend,
    get_top_routes,
    get_airlines,
    get_day_of_week,
    get_departure_hour,
    get_top_airports,
    get_duration_distribution,
)
from features import build_monthly_dataset, prepare_model_data
from models import train_linear_regression, train_decision_tree, train_random_forest
from cache import (
    cache_data,
    get_cache,
    has_cache,
    CACHE_KEY_DATA,
    CACHE_KEY_ANALYTICS,
    CACHE_KEY_LINEAR_REGRESSION,
    CACHE_KEY_DECISION_TREE,
    CACHE_KEY_RANDOM_FOREST,
    CACHE_KEY_ROUTES,
)
from config import DATA_PATH
import pandas as pd

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Global state
app_state = {}

@asynccontextmanager
async def lifespan(app: FastAPI):
    """Startup and shutdown events."""
    logger.info("Loading and processing data...")
    logger.info(f"Looking for CSV at: {DATA_PATH}")
    
    try:
        # Load data
        df, preprocessing_report = load_and_clean()
        logger.info(f"Loaded {len(df)} records after preprocessing")
        
        app_state["df"] = df
        app_state["preprocessing_report"] = preprocessing_report
        
        # Build monthly dataset and prepare for modeling
        train_df, test_df, forecast_df, routes = build_monthly_dataset(df)
        X_train, y_train, X_test, y_test, X_forecast, feature_cols = prepare_model_data(
            train_df, test_df, forecast_df, routes
        )
        
        logger.info(f"Training models with {len(X_train)} training samples...")
        
        # Train models
        lr_output = train_linear_regression(X_train, y_train, X_test, y_test, X_forecast, feature_cols, test_df)
        dt_output = train_decision_tree(X_train, y_train, X_test, y_test, X_forecast, feature_cols, test_df)
        rf_output = train_random_forest(X_train, y_train, X_test, y_test, X_forecast, feature_cols, test_df)
        
        # Cache models
        cache_data(CACHE_KEY_LINEAR_REGRESSION, lr_output)
        cache_data(CACHE_KEY_DECISION_TREE, dt_output)
        cache_data(CACHE_KEY_RANDOM_FOREST, rf_output)
        cache_data(CACHE_KEY_ROUTES, routes)
        
        logger.info("Models trained and cached successfully")
        
    except FileNotFoundError as e:
        logger.error(f"❌ Data file not found: {e}")
        logger.error(f"❌ Please place your CSV file at: {DATA_PATH}")
        app_state["error"] = f"CSV file not found at {DATA_PATH}"
    except Exception as e:
        logger.error(f"❌ Error during startup: {e}")
        import traceback
        logger.error(traceback.format_exc())
        app_state["error"] = str(e)
    
    yield
    
    logger.info("Shutting down...")

app = FastAPI(title="Aviation Analytics API", lifespan=lifespan)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["GET"],
    allow_headers=["*"],
)

@app.get("/health")
async def health():
    """Health check."""
    if "error" in app_state:
        return {"status": "error", "detail": app_state["error"]}
    return {"status": "ok"}

@app.get("/overview")
async def overview():
    """Overview KPIs."""
    if "df" not in app_state:
        raise HTTPException(status_code=500, detail=app_state.get("error", "Data not loaded"))
    
    kpis = get_overview_kpis(app_state["df"], app_state["preprocessing_report"])
    return kpis

@app.get("/preprocessing-report")
async def preprocessing_report():
    """Preprocessing steps report."""
    if "df" not in app_state:
        raise HTTPException(status_code=500, detail=app_state.get("error", "Data not loaded"))
    
    report = get_preprocessing_report(app_state["preprocessing_report"])
    return report

@app.get("/charts/monthly-trend")
async def charts_monthly_trend():
    """Monthly trend data."""
    if "df" not in app_state:
        raise HTTPException(status_code=500, detail=app_state.get("error", "Data not loaded"))
    
    return get_monthly_trend(app_state["df"])

@app.get("/charts/top-routes")
async def charts_top_routes(limit: int = 10):
    """Top routes."""
    if "df" not in app_state:
        raise HTTPException(status_code=500, detail=app_state.get("error", "Data not loaded"))
    
    return get_top_routes(app_state["df"], limit)

@app.get("/charts/airlines")
async def charts_airlines(limit: int = 10):
    """Airlines data."""
    if "df" not in app_state:
        raise HTTPException(status_code=500, detail=app_state.get("error", "Data not loaded"))
    
    return get_airlines(app_state["df"], limit)

@app.get("/charts/day-of-week")
async def charts_day_of_week():
    """Day of week data."""
    if "df" not in app_state:
        raise HTTPException(status_code=500, detail=app_state.get("error", "Data not loaded"))
    
    return get_day_of_week(app_state["df"])

@app.get("/charts/departure-hour")
async def charts_departure_hour():
    """Departure hour distribution."""
    if "df" not in app_state:
        raise HTTPException(status_code=500, detail=app_state.get("error", "Data not loaded"))
    
    return get_departure_hour(app_state["df"])

@app.get("/charts/top-airports")
async def charts_top_airports(limit: int = 10):
    """Top airports."""
    if "df" not in app_state:
        raise HTTPException(status_code=500, detail=app_state.get("error", "Data not loaded"))
    
    return get_top_airports(app_state["df"], limit)

@app.get("/charts/duration-distribution")
async def charts_duration_distribution():
    """Duration distribution."""
    if "df" not in app_state:
        raise HTTPException(status_code=500, detail=app_state.get("error", "Data not loaded"))
    
    return get_duration_distribution(app_state["df"])

@app.get("/routes")
async def routes():
    """List of modeled routes."""
    if not has_cache(CACHE_KEY_ROUTES):
        raise HTTPException(status_code=500, detail="Routes not available")
    
    routes_list = get_cache(CACHE_KEY_ROUTES)
    return {"routes": routes_list}

@app.get("/models/linear-regression")
async def models_linear_regression(route: str = None):
    """Linear regression model output."""
    if not has_cache(CACHE_KEY_LINEAR_REGRESSION):
        raise HTTPException(status_code=500, detail="Model not trained")
    
    output = get_cache(CACHE_KEY_LINEAR_REGRESSION)
    
    # Filter by route if specified
    if route:
        output = filter_model_output_by_route(output, route)
    
    return output

@app.get("/models/decision-tree")
async def models_decision_tree(route: str = None):
    """Decision tree model output."""
    if not has_cache(CACHE_KEY_DECISION_TREE):
        raise HTTPException(status_code=500, detail="Model not trained")
    
    output = get_cache(CACHE_KEY_DECISION_TREE)
    
    if route:
        output = filter_model_output_by_route(output, route)
    
    return output

@app.get("/models/random-forest")
async def models_random_forest(route: str = None):
    """Random forest model output."""
    if not has_cache(CACHE_KEY_RANDOM_FOREST):
        raise HTTPException(status_code=500, detail="Model not trained")
    
    output = get_cache(CACHE_KEY_RANDOM_FOREST)
    
    if route:
        output = filter_model_output_by_route(output, route)
    
    return output

@app.get("/models/comparison")
async def models_comparison():
    """Model comparison metrics."""
    if not all([
        has_cache(CACHE_KEY_LINEAR_REGRESSION),
        has_cache(CACHE_KEY_DECISION_TREE),
        has_cache(CACHE_KEY_RANDOM_FOREST),
    ]):
        raise HTTPException(status_code=500, detail="Models not trained")
    
    lr = get_cache(CACHE_KEY_LINEAR_REGRESSION)
    dt = get_cache(CACHE_KEY_DECISION_TREE)
    rf = get_cache(CACHE_KEY_RANDOM_FOREST)
    
    models_data = [
        {
            "model": "Linear Regression",
            "mae": lr["metrics"]["mae"],
            "rmse": lr["metrics"]["rmse"],
            "r2": lr["metrics"]["r2"],
            "mape": lr["metrics"]["mape"],
        },
        {
            "model": "Decision Tree",
            "mae": dt["metrics"]["mae"],
            "rmse": dt["metrics"]["rmse"],
            "r2": dt["metrics"]["r2"],
            "mape": dt["metrics"]["mape"],
        },
        {
            "model": "Random Forest",
            "mae": rf["metrics"]["mae"],
            "rmse": rf["metrics"]["rmse"],
            "r2": rf["metrics"]["r2"],
            "mape": rf["metrics"]["mape"],
        },
    ]
    
    # Find best model by RMSE
    best = min(models_data, key=lambda x: x["rmse"])
    
    return {
        "models": models_data,
        "best_model": best["model"],
    }

def filter_model_output_by_route(output, route):
    """
    Filter model output to show only a specific route.
    For now, since models are trained on aggregated data,
    we just return the aggregated output.
    In a full implementation, we'd retrain per-route.
    """
    # Placeholder: return as-is for now
    # TODO: Implement per-route model retraining if needed
    return output
