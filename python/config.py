import os
from datetime import datetime

# Date range for analysis
START_DATE = "2020-01-01"
END_DATE = "2025-12-31"

# Train/test/forecast split
TRAIN_END_YEAR = 2024
FORECAST_YEAR = 2026

# Top N routes by total flights (for modeling)
TOP_N_ROUTES = 30

# Random seed for reproducibility
RANDOM_STATE = 42

# Data path
DATA_PATH = os.getenv("DATA_PATH", "data/flights.csv")

# Max flight duration (minutes) - outlier cap
MAX_DURATION_MINUTES = 600

# Parse dates
START_DATE_OBJ = datetime.strptime(START_DATE, "%Y-%m-%d")
END_DATE_OBJ = datetime.strptime(END_DATE, "%Y-%m-%d")
