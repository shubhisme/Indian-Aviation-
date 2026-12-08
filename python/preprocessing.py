import pandas as pd
import numpy as np
import re
from datetime import datetime
from config import START_DATE, END_DATE, MAX_DURATION_MINUTES, START_DATE_OBJ, END_DATE_OBJ, DATA_PATH

def normalize_column_names(df):
    """Normalize column names: lowercase, strip whitespace."""
    df.columns = df.columns.str.strip().str.lower()
    return df

def strip_string_columns(df):
    """Strip whitespace from all string columns."""
    for col in df.select_dtypes(include="object").columns:
        df[col] = df[col].str.strip()
    return df

def parse_dates(df):
    """Parse date columns with error handling."""
    date_cols = ["ValidFrom", "ValidTo", "LastUpdated"]
    for col in date_cols:
        if col.lower() in df.columns:
            col_name = df.columns[df.columns.str.lower() == col.lower()][0]
            df[col_name] = pd.to_datetime(df[col_name], errors="coerce")
    return df

def fill_validity_dates(df):
    """Fill missing ValidFrom/ValidTo with range boundaries."""
    valid_from_col = df.columns[df.columns.str.lower() == "validfrom"][0] if "validfrom" in df.columns.str.lower() else None
    valid_to_col = df.columns[df.columns.str.lower() == "validto"][0] if "validto" in df.columns.str.lower() else None
    
    if valid_from_col:
        df[valid_from_col] = df[valid_from_col].fillna(START_DATE_OBJ)
    if valid_to_col:
        df[valid_to_col] = df[valid_to_col].fillna(END_DATE_OBJ)
    return df

def standardize_text(df):
    """Uppercase Origin/Destination, title-case Airline."""
    origin_col = [c for c in df.columns if c.lower() == "origin"][0] if "origin" in df.columns.str.lower() else None
    dest_col = [c for c in df.columns if c.lower() == "destination"][0] if "destination" in df.columns.str.lower() else None
    airline_col = [c for c in df.columns if c.lower() == "airline"][0] if "airline" in df.columns.str.lower() else None
    
    if origin_col:
        df[origin_col] = df[origin_col].str.upper()
    if dest_col:
        df[dest_col] = df[dest_col].str.upper()
    if airline_col:
        df[airline_col] = df[airline_col].str.title()
    
    return df

def parse_daysofweek(dow_str):
    """
    Parse daysOfWeek string into a 7-element boolean mask.
    Mon=0, Tue=1, ..., Sun=6
    """
    if pd.isna(dow_str):
        return None
    
    dow_str = str(dow_str).strip()
    mask = [False] * 7
    
    # Check for "Daily", "All", "Everyday"
    if dow_str.lower() in ["daily", "all", "everyday"]:
        return [True] * 7
    
    # Map abbreviations and full names
    day_map = {
        "mon": 0, "monday": 0,
        "tue": 1, "tuesday": 1,
        "wed": 2, "wednesday": 2,
        "thu": 3, "thursday": 3,
        "fri": 4, "friday": 4,
        "sat": 5, "saturday": 5,
        "sun": 6, "sunday": 6,
    }
    
    # Try digit strings (1-7, where 1=Mon, 7=Sun)
    if dow_str.isdigit():
        for digit in dow_str:
            idx = int(digit) - 1
            if 0 <= idx <= 6:
                mask[idx] = True
        return mask if any(mask) else None
    
    # Split by common delimiters
    parts = re.split(r'[,/\s]+', dow_str.lower())
    
    for part in parts:
        part = part.strip()
        
        # Check for ranges (e.g., "Mon-Fri")
        if "-" in part:
            range_parts = part.split("-")
            if len(range_parts) == 2:
                start = day_map.get(range_parts[0].strip())
                end = day_map.get(range_parts[1].strip())
                if start is not None and end is not None:
                    if start <= end:
                        for i in range(start, end + 1):
                            mask[i] = True
                    else:
                        for i in range(start, 7):
                            mask[i] = True
                        for i in range(0, end + 1):
                            mask[i] = True
        else:
            if part in day_map:
                mask[day_map[part]] = True
    
    return mask if any(mask) else None

def parse_time_to_minutes(time_str):
    """Convert HH:MM to minutes since midnight."""
    if pd.isna(time_str):
        return None
    
    time_str = str(time_str).strip()
    try:
        parts = time_str.split(":")
        if len(parts) == 2:
            hours = int(parts[0])
            minutes = int(parts[1])
            return hours * 60 + minutes
    except:
        pass
    return None

def load_and_clean():
    """
    Load CSV, clean, and filter. Returns cleaned DataFrame and preprocessing report.
    """
    report = {}
    
    # Step 1: Load
    try:
        df = pd.read_csv(DATA_PATH)
    except FileNotFoundError:
        raise FileNotFoundError(f"CSV not found at {DATA_PATH}")
    
    report["step_1_loaded"] = len(df)
    
    # Step 2: Normalize columns and strip whitespace
    df = normalize_column_names(df)
    df = strip_string_columns(df)
    report["step_2_normalized"] = len(df)
    
    # Step 3: Parse dates
    df = parse_dates(df)
    report["step_3_dates_parsed"] = len(df)
    
    # Step 4: Drop rows missing critical fields
    critical_fields = ["airline", "flightnumber", "origin", "destination", "daysofweek"]
    df = df.dropna(subset=critical_fields)
    report["step_4_critical_fields"] = len(df)
    
    # Step 5: Fill missing validity dates
    df = fill_validity_dates(df)
    report["step_5_dates_filled"] = len(df)
    
    # Step 6: Standardize text
    df = standardize_text(df)
    report["step_6_text_standardized"] = len(df)
    
    # Step 7: Remove self-loops
    origin_col = [c for c in df.columns if c.lower() == "origin"][0]
    dest_col = [c for c in df.columns if c.lower() == "destination"][0]
    df = df[df[origin_col] != df[dest_col]]
    report["step_7_self_loops_removed"] = len(df)
    
    # Step 8: Remove exact duplicates
    df = df.drop_duplicates()
    report["step_8_duplicates_removed"] = len(df)
    
    # Step 9: Filter to 2020-2025 and clip dates
    valid_from_col = [c for c in df.columns if c.lower() == "validfrom"][0]
    valid_to_col = [c for c in df.columns if c.lower() == "validto"][0]
    
    df = df[(df[valid_to_col] >= START_DATE_OBJ) & (df[valid_from_col] <= END_DATE_OBJ)]
    df[valid_from_col] = df[valid_from_col].clip(lower=START_DATE_OBJ)
    df[valid_to_col] = df[valid_to_col].clip(upper=END_DATE_OBJ)
    df = df[df[valid_from_col] <= df[valid_to_col]]
    report["step_9_date_filtered"] = len(df)
    
    # Step 10: Parse daysOfWeek
    dow_col = [c for c in df.columns if c.lower() == "daysofweek"][0]
    df["dow_mask"] = df[dow_col].apply(parse_daysofweek)
    df = df[df["dow_mask"].notna()]
    report["step_10_dow_parsed"] = len(df)
    
    # Step 11: Parse times
    dep_col = [c for c in df.columns if c.lower() == "scheduleddeparturetime"][0]
    arr_col = [c for c in df.columns if c.lower() == "scheduledarrivaltime"][0]
    
    df["dep_minutes"] = df[dep_col].apply(parse_time_to_minutes)
    df["arr_minutes"] = df[arr_col].apply(parse_time_to_minutes)
    df = df[df["dep_minutes"].notna() & df["arr_minutes"].notna()]
    report["step_11_times_parsed"] = len(df)
    
    # Step 12: Compute duration
    df["duration_minutes"] = df["arr_minutes"] - df["dep_minutes"]
    df.loc[df["duration_minutes"] < 0, "duration_minutes"] += 1440
    df = df[(df["duration_minutes"] > 0) & (df["duration_minutes"] <= MAX_DURATION_MINUTES)]
    report["step_12_duration_computed"] = len(df)
    
    # Add helper columns
    df["route"] = df[origin_col] + "-" + df[dest_col]
    df["dep_hour"] = df["dep_minutes"] // 60
    
    report["final_rows"] = len(df)
    
    return df, report

def get_preprocessing_report_items(report):
    """Convert report dict to list of step items."""
    steps = [
        ("Loaded CSV", report.get("step_1_loaded", 0)),
        ("Normalized columns", report.get("step_2_normalized", 0)),
        ("Parsed dates", report.get("step_3_dates_parsed", 0)),
        ("Dropped missing critical fields", report.get("step_4_critical_fields", 0)),
        ("Filled missing validity dates", report.get("step_5_dates_filled", 0)),
        ("Standardized text", report.get("step_6_text_standardized", 0)),
        ("Removed self-loops", report.get("step_7_self_loops_removed", 0)),
        ("Removed duplicates", report.get("step_8_duplicates_removed", 0)),
        ("Filtered to 2020-2025", report.get("step_9_date_filtered", 0)),
        ("Parsed daysOfWeek", report.get("step_10_dow_parsed", 0)),
        ("Parsed times", report.get("step_11_times_parsed", 0)),
        ("Computed duration", report.get("step_12_duration_computed", 0)),
    ]
    return [{"step": s[0], "rows_remaining": s[1]} for s in steps]
