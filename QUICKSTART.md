# Quick Start Guide

This guide gets the dashboard running in 5 minutes.

## Prerequisites

- Node.js 18+ 
- Python 3.9+
- A CSV file with flight data (see **Sample Data** below)

## Quick Start

### 1. Install Frontend Dependencies

```bash
npm install
```

### 2. Prepare Backend & Data

```bash
cd python

# Create virtual environment
python -m venv venv

# Activate it
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate

# Install Python dependencies
pip install -r requirements.txt

# Generate sample data for testing (optional, or use your own)
python generate_sample_data.py
# This creates python/data/flights.csv

# Or place your Kaggle CSV at python/data/flights.csv
```

### 3. Start Backend

```bash
# From python/ directory (venv activated)
uvicorn main:app --reload --port 8000
```

You should see:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Application startup complete
INFO:     Loading and processing data...
```

### 4. Start Frontend (new terminal)

```bash
# From repo root
npm run dev
```

Open **http://localhost:3000** in your browser.

## Troubleshooting

### "API is offline"
- Check backend is running: `uvicorn main:app --reload --port 8000` from `python/` directory
- Verify `.env.local` has `PYTHON_API_URL=http://localhost:8000`

### "CSV not found"
- Run `python generate_sample_data.py` from `python/` directory
- Or place your CSV at `python/data/flights.csv`

### TypeError in preprocessing
- Ensure your CSV has these columns: Airline, FlightNumber, Origin, Destination, daysOfWeek, ScheduledDepartureTime, ScheduledArrivalTime, Timezone, ValidFrom, ValidTo, LastUpdated
- Column names are normalized (case-insensitive, whitespace stripped)

### Python module import errors
- Ensure venv is activated: `source venv/bin/activate` (or `venv\Scripts\activate` on Windows)
- Run `pip install -r requirements.txt`

## Expected Dashboard Features

✅ **Data Insights:** 7 descriptive charts (trends, top routes, airlines, hours, etc.)
✅ **Models:** 3 ML models (Linear Regression, Decision Tree, Random Forest)
✅ **Forecasts:** 2026 predictions with 2025 test set evaluation
✅ **Route Selector:** View model outputs per route or aggregated
✅ **Dark Theme:** Modern slate/indigo color scheme
✅ **Responsive:** Mobile, tablet, desktop layouts
✅ **Error Handling:** Loading states, error messages, retry buttons

## Next Steps

- See `README.md` for full documentation
- Explore `AVIATION-DASHBOARD-SPEC.md` for detailed specifications
- Check Python logs if data doesn't load
- Try different routes in the Route Selector dropdown
