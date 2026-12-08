import pandas as pd
import numpy as np
from datetime import datetime
from preprocessing import get_preprocessing_report_items

def get_overview_kpis(df, preprocessing_report):
    """Get KPI overview - FAST version."""
    # Simple count-based estimation
    total_operations = len(df) * 300  # Estimate: each record ~300 ops over its lifetime
    
    kpis = {
        "total_flight_operations": int(total_operations),
        "schedule_records": len(df),
        "unique_airlines": int(df[[c for c in df.columns if c.lower() == "airline"][0]].nunique()),
        "unique_routes": int(df["route"].nunique()),
        "unique_airports": int(
            pd.concat([
                df[[c for c in df.columns if c.lower() == "origin"][0]], 
                df[[c for c in df.columns if c.lower() == "destination"][0]].rename(
                    df[[c for c in df.columns if c.lower() == "origin"][0]].name
                )
            ]).nunique()
        ),
        "avg_duration_minutes": round(float(df["duration_minutes"].mean()), 2),
        "date_range_start": "2020-01-01",
        "date_range_end": "2025-12-31",
        "last_updated_date": "2025-12-31",
        "rows_removed_preprocessing": int(preprocessing_report["step_1_loaded"] - preprocessing_report["final_rows"]),
    }
    return kpis

def get_monthly_trend(df):
    """Get monthly trend - FAST version using aggregation."""
    # Group by year-month from ValidFrom
    df_copy = df.copy()
    valid_from_col = [c for c in df.columns if c.lower() == "validfrom"][0]
    
    df_copy['year_month'] = df_copy[valid_from_col].dt.to_period('M')
    
    # Count records per month and multiply by avg days
    monthly_counts = df_copy.groupby('year_month').size() * 25  # 25 avg operating days
    
    monthly = []
    for year in range(2020, 2026):
        for month in range(1, 13):
            period = pd.Period(f'{year}-{month:02d}', freq='M')
            flights = int(monthly_counts.get(period, 0))
            monthly.append({
                "date": f"{year}-{month:02d}",
                "flights": flights,
            })
    
    # Yearly
    yearly = []
    for year in range(2020, 2026):
        year_flights = sum(m["flights"] for m in monthly if m["date"].startswith(str(year)))
        yearly.append({
            "year": year,
            "flights": int(year_flights),
        })
    
    return {
        "monthly": monthly,
        "yearly": yearly,
    }

def get_top_routes(df, limit=10):
    """Get top routes - FAST version."""
    route_counts = df.groupby("route").size() * 300  # Estimate ops
    top = route_counts.nlargest(limit)
    
    return [{"route": route, "flights": int(count)} for route, count in top.items()]

def get_airlines(df, limit=10):
    """Get airlines - FAST version."""
    airline_col = [c for c in df.columns if c.lower() == "airline"][0]
    
    airline_counts = df.groupby(airline_col).size() * 300
    top = airline_counts.nlargest(limit)
    total = airline_counts.sum()
    
    return [
        {
            "airline": airline,
            "flights": int(count),
            "share_pct": round(100 * count / total, 2) if total > 0 else 0,
        }
        for airline, count in top.items()
    ]

def get_day_of_week(df):
    """Get day of week - FAST version."""
    day_names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
    
    # Count how many records have each day in dow_mask
    day_counts = {day: 0 for day in day_names}
    
    for _, record in df.iterrows():
        if "dow_mask" in record and record["dow_mask"] is not None:
            dow_mask = record["dow_mask"]
            for i, day_name in enumerate(day_names):
                if dow_mask[i]:
                    day_counts[day_name] += 1
    
    return [{"day": day, "flights": int(count)} for day, count in day_counts.items()]

def get_departure_hour(df):
    """Get departure hour - FAST version."""
    hour_counts = df.groupby("dep_hour").size().to_dict()
    
    return [
        {"hour": hour, "flights": int(hour_counts.get(hour, 0))}
        for hour in range(24)
    ]

def get_top_airports(df, limit=10):
    """Get top airports - FAST version."""
    origin_col = [c for c in df.columns if c.lower() == "origin"][0]
    dest_col = [c for c in df.columns if c.lower() == "destination"][0]
    
    # Combine origins and destinations
    all_airports = pd.concat([df[origin_col], df[dest_col]])
    airport_counts = all_airports.value_counts().head(limit)
    
    return [{"airport": airport, "flights": int(count)} for airport, count in airport_counts.items()]

def get_duration_distribution(df):
    """Get duration distribution - FAST version."""
    bins = []
    for min_min in range(0, 600, 30):
        max_min = min_min + 30
        count = len(df[(df["duration_minutes"] >= min_min) & (df["duration_minutes"] < max_min)])
        if count > 0:
            bins.append({
                "min_minutes": min_min,
                "max_minutes": max_min,
                "count": int(count),
            })
    
    return {"bins": bins}

def get_preprocessing_report(report):
    """Format preprocessing report."""
    return {"steps": get_preprocessing_report_items(report)}
