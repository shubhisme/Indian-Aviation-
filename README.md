# India Aviation Schedule Analytics

A data analysis dashboard for Indian domestic flight schedules (2020–2025) using machine learning predictions and interactive visualizations.

## Stack

- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS, Recharts
- **Backend**: Python FastAPI with pandas, scikit-learn
- **Connection**: Next.js API routes proxy to FastAPI

## Prerequisites

- Node.js 18+ and npm
- Python 3.9+
- Kaggle Indian Aviation Dataset CSV (see **Setup** below)

## Setup

### 1. Frontend (Next.js)

```bash
# From the repo root
npm install

# Create .env.local
echo "PYTHON_API_URL=http://localhost:8000" > .env.local

# Start development server
npm run dev
```

Frontend runs at `http://localhost:3000`

### 2. Backend (Python FastAPI)

```bash
# Navigate to python directory
cd python

# Create and activate virtual environment
python -m venv venv
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Download Kaggle Indian Aviation Dataset
# Place the CSV at: python/data/flights.csv
# (The filename is configurable via DATA_PATH env var)

# Start FastAPI server
uvicorn main:app --reload --port 8000
```

Backend runs at `http://localhost:8000`

## Running Both

**Option 1: Two Terminal Windows**

- Terminal 1 (from repo root): `npm run dev`
- Terminal 2 (from repo root): `cd python && source venv/bin/activate && uvicorn main:app --reload --port 8000`

**Option 2: Single Command (if concurrently installed)**

```bash
npm run dev:all
```

## CSV Format

Place your Kaggle CSV at `python/data/flights.csv` with these columns:

| Column | Example |
|--------|---------|
| Airline | IndiGo |
| FlightNumber | 6E101 |
| Origin | DEL |
| Destination | BOM |
| daysOfWeek | Mon,Tue,Wed,Thu,Fri |
| ScheduledDepartureTime | 06:00 |
| ScheduledArrivalTime | 09:15 |
| Timezone | IST |
| ValidFrom | 2020-01-01 |
| ValidTo | 2025-12-31 |
| LastUpdated | 2025-01-15 |

Column names are matched case-insensitively with whitespace stripped.

## Project Structure

```
.
├── app/
│   ├── page.tsx                 # Main dashboard (the ONLY page)
│   ├── layout.tsx
│   ├── globals.css
│   └── api/py/[...path]/
│       └── route.ts              # Proxy to FastAPI
├── components/dashboard/
│   ├── Header.tsx
│   ├── KpiCards.tsx
│   ├── ChartCard.tsx             # Reusable card wrapper
│   ├── MonthlyTrendChart.tsx
│   ├── TopRoutesChart.tsx
│   ├── AirlinesChart.tsx
│   ├── DayOfWeekChart.tsx
│   ├── DepartureHourChart.tsx
│   ├── TopAirportsChart.tsx
│   ├── DurationChart.tsx
│   ├── ModelSection.tsx          # For 3 models
│   ├── ModelComparison.tsx
│   └── RouteSelector.tsx
├── lib/
│   ├── api.ts                    # Fetch helper
│   └── types.ts                  # TypeScript types
├── python/
│   ├── main.py                   # FastAPI app + routes
│   ├── config.py                 # Configuration
│   ├── preprocessing.py          # Data cleaning
│   ├── features.py               # Feature engineering
│   ├── analytics.py              # Descriptive statistics
│   ├── models.py                 # ML models
│   ├── cache.py                  # In-memory cache
│   ├── requirements.txt
│   └── data/
│       └── flights.csv           # (Place your CSV here)
├── .env.local                    # Environment config
└── README.md
```

## Features

### Data Insights (Descriptive Charts)

- **Monthly Trend**: Flight operations over time with year-over-year summary
- **Top Routes**: Most frequently operated routes
- **Airlines**: Operations by carrier with market share
- **Day of Week**: Distribution across weekdays
- **Departure Hours**: Schedule distribution by hour of day
- **Top Airports**: Busiest origin and destination airports
- **Duration Distribution**: Histogram of flight durations

### Predictive Models

Three supervised learning models predict **flights per route per month**:

1. **Linear Regression** (with StandardScaler)
   - Coefficients: top 15 features
   - Residuals scatter plot

2. **Decision Tree** (max_depth=8, min_samples_leaf=3)
   - Feature importance
   - Tree depth and leaf count

3. **Random Forest** (200 trees, max_depth=12)
   - Feature importance
   - Ensemble info

**Model Details:**
- **Train**: 2020–2024 data
- **Test**: 2025 data
- **Forecast**: 2026 monthly predictions
- **Metrics**: MAE, RMSE, R², MAPE
- **Route Selector**: View model outputs for specific routes or all routes aggregated
- **Comparison**: Side-by-side metrics and best-model highlight

### UI

- **Dark theme** with slate and indigo accent colors
- **Responsive grid**: 1 col mobile, 2 cols tablet, 2–3 cols desktop
- **Loading skeletons** for each chart
- **Error states** with retry buttons
- **Tooltips** on hover with formatted numbers
- **KPI cards** with preprocessing report (click to expand)
- **Model color coding**: Blue (Linear), Emerald (Tree), Amber (Forest)

## Data Processing

**Preprocessing Pipeline:**

1. Load CSV, normalize column names
2. Parse dates with error handling
3. Drop rows with missing critical fields
4. Fill missing date boundaries
5. Standardize text (uppercase origins/destinations, title-case airlines)
6. Remove self-loops (same origin/destination)
7. Remove duplicates
8. Filter to 2020–2025 and clip date windows
9. Parse `daysOfWeek` into 7-bit mask (supports "Daily", ranges, abbreviations)
10. Parse departure/arrival times to minutes
11. Compute flight duration with overnight wrap-around
12. Add helper columns (route, departure hour)

**Monthly Expansion:**

Each schedule record is expanded to monthly operations using:
- Validity window overlap with calendar month
- Day-of-week mask to count operating days
- Vectorized `numpy` operations for performance

**Feature Engineering:**

- Time index (months since 2020)
- Cyclical encoding (sin/cos of month)
- Route one-hot encoding (top 30 routes)
- Airline and flight number counts
- Average departure hour and duration

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Health check |
| GET | `/overview` | KPI summary |
| GET | `/preprocessing-report` | Step-by-step row counts |
| GET | `/charts/monthly-trend` | Monthly + yearly trend |
| GET | `/charts/top-routes?limit=10` | Top N routes |
| GET | `/charts/airlines?limit=10` | Airline shares |
| GET | `/charts/day-of-week` | Weekday distribution |
| GET | `/charts/departure-hour` | Hourly distribution |
| GET | `/charts/top-airports?limit=10` | Airport operations |
| GET | `/charts/duration-distribution` | Duration histogram |
| GET | `/routes` | List of modeled routes |
| GET | `/models/linear-regression?route=` | Linear Regression output |
| GET | `/models/decision-tree?route=` | Decision Tree output |
| GET | `/models/random-forest?route=` | Random Forest output |
| GET | `/models/comparison` | Metrics comparison + best model |

All responses are JSON. Errors return HTTP 500 with a detail message.

## Notes

- **No authentication**: This is a demonstration dashboard.
- **No database**: All data is processed in-memory and cached.
- **Single page**: One dashboard at `/`; no other routes.
- **Train/test split**: Time-based (no shuffling) to prevent leakage.
- **Forecast**: 2026 predictions use 2025 feature averages.
- **Top N filtering**: Models train only on top 30 routes for speed and readability.

## Troubleshooting

**"Python API is not running"**
- Ensure FastAPI server is running: `uvicorn main:app --reload --port 8000` from `/python`
- Check `PYTHON_API_URL` in `.env.local` (default: `http://localhost:8000`)

**"CSV not found"**
- Place your data file at `python/data/flights.csv`
- Or set `DATA_PATH` environment variable before starting FastAPI

**Missing columns in CSV**
- Column names are normalized (lowercase, whitespace stripped)
- Ensure your CSV has the required columns (see **CSV Format** above)

**Models not training**
- Check Python logs for data processing errors
- Ensure at least 2020–2024 data is available for training

## Future Enhancements

- Per-route model retraining
- Time-series cross-validation
- Hyperparameter tuning
- Ensemble stacking
- Real-time data updates
- Export/download reports


