import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from config import START_DATE_OBJ, END_DATE_OBJ, TOP_N_ROUTES, TRAIN_END_YEAR, FORECAST_YEAR

def build_monthly_dataset(df):
    """
    Build monthly dataset - FAST version using aggregation.
    """
    # Get column names (lowercase)
    airline_col = [c for c in df.columns if c.lower() == "airline"][0]
    flight_col = [c for c in df.columns if c.lower() == "flightnumber"][0]
    
    # Get top N routes
    route_counts = df.groupby("route").size().sort_values(ascending=False)
    top_routes = route_counts.head(TOP_N_ROUTES).index.tolist()
    
    df_modeled = df[df["route"].isin(top_routes)].copy()
    
    # Pre-compute: each route gets average stats
    monthly_data = []
    
    for route in top_routes:
        route_df = df_modeled[df_modeled["route"] == route]
        
        # Simple aggregation - count records per route per year
        for year in range(2020, 2026):
            for month in range(1, 13):
                # Rough estimate: records * 25 days (avg month)
                month_records = route_df[
                    ((route_df["validfrom"].dt.year <= year) | 
                     ((route_df["validfrom"].dt.year == year) & (route_df["validfrom"].dt.month <= month))) &
                    ((route_df["validto"].dt.year >= year) | 
                     ((route_df["validto"].dt.year == year) & (route_df["validto"].dt.month >= month)))
                ]
                
                if len(month_records) == 0:
                    if year > TRAIN_END_YEAR:
                        continue
                    flights_this_month = 0
                else:
                    # Estimate: 25 operating days per month avg
                    flights_this_month = len(month_records) * 25
                
                # Stats
                if len(month_records) > 0:
                    airline_count = month_records[airline_col].nunique()
                    unique_flights = month_records[flight_col].nunique()
                    avg_dep_hour = month_records["dep_hour"].mean()
                    avg_duration = month_records["duration_minutes"].mean()
                else:
                    airline_count = 0
                    unique_flights = 0
                    avg_dep_hour = 0
                    avg_duration = 0
                
                # Time features
                months_since_2020 = (year - 2020) * 12 + (month - 1)
                month_sin = np.sin(2 * np.pi * month / 12)
                month_cos = np.cos(2 * np.pi * month / 12)
                
                monthly_data.append({
                    "route": route,
                    "year": year,
                    "month": month,
                    "flights": flights_this_month,
                    "time_index": months_since_2020,
                    "month_sin": month_sin,
                    "month_cos": month_cos,
                    "airline_count": airline_count,
                    "unique_flight_numbers": unique_flights,
                    "avg_departure_hour": avg_dep_hour,
                    "avg_duration_min": avg_duration,
                })
    
    df_monthly = pd.DataFrame(monthly_data)
    
    if len(df_monthly) == 0:
        raise ValueError("No monthly data generated")
    
    # One-hot encode
    route_dummies = pd.get_dummies(df_monthly["route"], prefix="route")
    df_monthly = pd.concat([df_monthly, route_dummies], axis=1)
    
    # Split
    train_df = df_monthly[df_monthly["year"] <= TRAIN_END_YEAR].copy()
    test_df = df_monthly[df_monthly["year"] == TRAIN_END_YEAR + 1].copy()
    
    # Forecast
    forecast_2026 = []
    for route in top_routes:
        route_2025 = df_monthly[
            (df_monthly["route"] == route) & (df_monthly["year"] == 2025)
        ]
        
        if len(route_2025) > 0:
            avg_airline_count = route_2025["airline_count"].mean()
            avg_unique_flights = route_2025["unique_flight_numbers"].mean()
            avg_dep_hour = route_2025["avg_departure_hour"].mean()
            avg_duration = route_2025["avg_duration_min"].mean()
        else:
            avg_airline_count = 0
            avg_unique_flights = 0
            avg_dep_hour = 0
            avg_duration = 0
        
        for month in range(1, 13):
            months_since_2020 = (2026 - 2020) * 12 + (month - 1)
            month_sin = np.sin(2 * np.pi * month / 12)
            month_cos = np.cos(2 * np.pi * month / 12)
            
            forecast_2026.append({
                "route": route,
                "year": 2026,
                "month": month,
                "flights": None,
                "time_index": months_since_2020,
                "month_sin": month_sin,
                "month_cos": month_cos,
                "airline_count": avg_airline_count,
                "unique_flight_numbers": avg_unique_flights,
                "avg_departure_hour": avg_dep_hour,
                "avg_duration_min": avg_duration,
            })
    
    df_forecast = pd.DataFrame(forecast_2026)
    df_forecast = pd.concat(
        [df_forecast, pd.get_dummies(df_forecast["route"], prefix="route")],
        axis=1
    )
    
    return train_df, test_df, df_forecast, top_routes


def prepare_model_data(train_df, test_df, forecast_df, routes):
    """Prepare feature matrices."""
    feature_cols = [
        "time_index",
        "month_sin",
        "month_cos",
        "airline_count",
        "unique_flight_numbers",
        "avg_departure_hour",
        "avg_duration_min",
    ] + [col for col in train_df.columns if col.startswith("route_")]
    
    X_train = train_df[feature_cols].fillna(0)
    y_train = train_df["flights"]
    
    X_test = test_df[feature_cols].fillna(0)
    y_test = test_df["flights"]
    
    X_forecast = forecast_df[feature_cols].fillna(0)
    
    return X_train, y_train, X_test, y_test, X_forecast, feature_cols
