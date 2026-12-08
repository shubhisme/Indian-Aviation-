# Verification Checklist

Use this checklist to verify the implementation is complete and working.

## Files & Structure

### Frontend Files
- [ ] `app/page.tsx` - Main dashboard page exists
- [ ] `app/layout.tsx` - Root layout with metadata
- [ ] `app/globals.css` - Dark theme CSS
- [ ] `app/api/py/[...path]/route.ts` - API proxy route
- [ ] `lib/api.ts` - Fetch helper exists
- [ ] `lib/types.ts` - TypeScript types defined
- [ ] `components/dashboard/Header.tsx` - Header component
- [ ] `components/dashboard/KpiCards.tsx` - KPI display
- [ ] `components/dashboard/ChartCard.tsx` - Card wrapper
- [ ] `components/dashboard/MonthlyTrendChart.tsx` - Monthly trend
- [ ] `components/dashboard/TopRoutesChart.tsx` - Top routes
- [ ] `components/dashboard/AirlinesChart.tsx` - Airlines
- [ ] `components/dashboard/DayOfWeekChart.tsx` - Weekday dist.
- [ ] `components/dashboard/DepartureHourChart.tsx` - Hour dist.
- [ ] `components/dashboard/TopAirportsChart.tsx` - Top airports
- [ ] `components/dashboard/DurationChart.tsx` - Duration hist.
- [ ] `components/dashboard/RouteSelector.tsx` - Route dropdown
- [ ] `components/dashboard/ModelSection.tsx` - Model display
- [ ] `components/dashboard/ModelComparison.tsx` - Model compare

### Backend Files
- [ ] `python/main.py` - FastAPI app with all endpoints
- [ ] `python/config.py` - Configuration constants
- [ ] `python/preprocessing.py` - Data cleaning pipeline
- [ ] `python/features.py` - Feature engineering
- [ ] `python/analytics.py` - Descriptive statistics
- [ ] `python/models.py` - Three ML models
- [ ] `python/cache.py` - In-memory caching
- [ ] `python/requirements.txt` - Python dependencies
- [ ] `python/generate_sample_data.py` - Test data generator
- [ ] `python/data/` - Directory exists (created)

### Configuration Files
- [ ] `.env.local` - Has PYTHON_API_URL
- [ ] `package.json` - Has recharts dependency
- [ ] `tsconfig.json` - Exists
- [ ] `next.config.ts` - Exists

### Documentation
- [ ] `README.md` - Complete documentation
- [ ] `QUICKSTART.md` - 5-minute setup guide
- [ ] `IMPLEMENTATION_SUMMARY.md` - This implementation
- [ ] `AVIATION-DASHBOARD-SPEC.md` - Original spec

---

## Functionality Tests

### Backend Endpoints (run after `uvicorn main:app --reload --port 8000`)

```bash
# In another terminal, test endpoints:

# Health check
curl http://localhost:8000/health

# Overview KPIs
curl http://localhost:8000/overview

# Charts
curl http://localhost:8000/charts/monthly-trend
curl http://localhost:8000/charts/top-routes
curl http://localhost:8000/charts/airlines
curl http://localhost:8000/charts/day-of-week
curl http://localhost:8000/charts/departure-hour
curl http://localhost:8000/charts/top-airports
curl http://localhost:8000/charts/duration-distribution

# Routes list
curl http://localhost:8000/routes

# Models
curl http://localhost:8000/models/linear-regression
curl http://localhost:8000/models/decision-tree
curl http://localhost:8000/models/random-forest
curl http://localhost:8000/models/comparison

# Preprocessing report
curl http://localhost:8000/preprocessing-report
```

Expected: All return JSON with 200 status code.

### Frontend (after `npm run dev`, visit http://localhost:3000)

**Header:**
- [ ] Title "India Aviation Schedule Analytics" displays
- [ ] Subtitle "Domestic flight schedules, 2020–2025" displays
- [ ] API status pill shows (animated dot + "API Online" or "API Offline")

**KPI Cards:**
- [ ] 7 cards display: Total Operations, Records, Airlines, Routes, Airports, Avg Duration, Coverage
- [ ] Each card has a label and formatted number
- [ ] "Rows Removed in Preprocessing" card is clickable
- [ ] Clicking shows preprocessing steps table

**Data Insights Section:**
- [ ] Monthly Trend chart displays (area chart + yearly table)
- [ ] Top 10 Routes displays (horizontal bar)
- [ ] Airlines chart displays (vertical bars)
- [ ] Day of Week chart displays (bars for Mon-Sun)
- [ ] Departure Hours chart displays (area chart for 0-23)
- [ ] Top Airports displays (horizontal bars)
- [ ] Duration Distribution displays (histogram)

**Models Section:**
- [ ] "Methodology" box explains train/test/forecast approach
- [ ] Route Selector dropdown loads and shows "All Routes (Total)" + 30 route options
- [ ] Can select a route (UI should fetch model data)
- [ ] Three model sections display:
  - **Linear Regression** (blue): MAE, RMSE, R², MAPE metrics + 4 sub-charts
  - **Decision Tree** (emerald): Same metrics + tree depth/leaves + 3 sub-charts
  - **Random Forest** (amber): Same metrics + tree count/depth + 3 sub-charts

**Model Details:**
- [ ] Each model shows "Actual vs Predicted" line chart with 2026 dashed forecast
- [ ] Each model shows "Predicted vs Actual Scatter" chart
- [ ] Each model shows "Top 15 Features" bar chart
- [ ] Linear Regression additionally shows "Residuals" scatter chart

**Model Comparison:**
- [ ] "Error Metrics" chart compares MAE/RMSE across 3 models
- [ ] "R² Score" chart compares R² across 3 models
- [ ] Metrics table shows all 4 metrics for all 3 models
- [ ] Best model highlighted with "Best" badge (lowest RMSE)

**Loading & Error States:**
- [ ] Charts show spinning loader initially
- [ ] If API fails, shows error message + "Retry" button
- [ ] Retry button re-fetches data

**Tooltips & Formatting:**
- [ ] Hover over chart data points shows tooltip with formatted numbers
- [ ] Numbers use Indian locale format (e.g., "1,00,000")

**Responsiveness:**
- [ ] On mobile: 1 column layout
- [ ] On tablet: 2 column layout
- [ ] On desktop: 2–3 column layout
- [ ] Text readable, charts scale properly

---

## Data Processing Tests

### Python Backend Logs (while running)

Look for these log messages:

```
INFO:     Uvicorn running on http://127.0.0.1:8000
INFO:     Loading and processing data...
INFO:     Loaded XXX records after preprocessing
INFO:     Training models with XXX training samples...
INFO:     Models trained and cached successfully
```

No errors should appear.

### Preprocessing Pipeline

After backend starts, check that:
- [ ] Data loads from `python/data/flights.csv`
- [ ] 12 preprocessing steps complete without errors
- [ ] Final row count > 0
- [ ] No "FileNotFoundError" or "CSV not found" messages

### Model Training

After data loads, check that:
- [ ] Linear Regression trains and returns metrics
- [ ] Decision Tree trains and returns metrics
- [ ] Random Forest trains and returns metrics
- [ ] All 3 models have MAE, RMSE, R², MAPE values
- [ ] 2026 forecast data generated (12 months)

---

## Data Verification

### Sample Data Generation (Optional)

```bash
cd python
python generate_sample_data.py
```

Expected output:
```
Generated 500 records to data/flights.csv
   Airline FlightNumber Origin Destination daysOfWeek ...
0  IndiGo        IG001    DEL         BOM       Daily ...
...
```

### CSV Requirements

If using real data, verify:
- [ ] CSV has 11 columns: Airline, FlightNumber, Origin, Destination, daysOfWeek, ScheduledDepartureTime, ScheduledArrivalTime, Timezone, ValidFrom, ValidTo, LastUpdated
- [ ] Dates are YYYY-MM-DD format
- [ ] Times are HH:MM format
- [ ] At least 100+ records for meaningful analysis
- [ ] Data spans 2020-2025

---

## Performance Checks

### Response Times

After both servers running, test with browser DevTools (Network tab):

- [ ] Dashboard loads in < 3 seconds
- [ ] Each chart request < 1 second
- [ ] Switching routes < 500ms
- [ ] No network errors (4xx, 5xx)

### Memory Usage

- [ ] Python process uses < 500MB RAM
- [ ] Next.js dev server < 300MB RAM
- [ ] No memory leaks over 10 minutes

---

## Browser Compatibility

Test in:
- [ ] Chrome/Edge (latest) - Full functionality
- [ ] Firefox (latest) - Full functionality
- [ ] Safari (latest) - Full functionality
- [ ] Mobile browser - Responsive layout works

---

## Edge Cases

### Empty / Missing Data

- [ ] If CSV is empty, shows appropriate error
- [ ] If CSV missing, shows "CSV not found" error
- [ ] If a chart has no data, shows gracefully (empty state)

### Date Filtering

- [ ] Only 2020-2025 data displayed
- [ ] Records outside range removed in preprocessing
- [ ] 2026 forecast shown as dashed line in charts

### Route Selection

- [ ] "All Routes" shows aggregated numbers
- [ ] Specific route selection filters correctly
- [ ] Switching routes updates all 3 model charts

---

## Checklist Summary

**Total Items**: ~80  
**Completed**: _____ / 80  
**Percentage**: _____

### Status
- [ ] 0-20% done: Implementation issues
- [ ] 20-50% done: Major features working
- [ ] 50-80% done: Most features working, minor issues
- [ ] 80-100% done: Fully functional, production-ready

---

## Troubleshooting Guide

If items above fail, check:

| Issue | Solution |
|-------|----------|
| API endpoint returns 502 | Ensure FastAPI running on port 8000 |
| CSV not found | Generate with `python generate_sample_data.py` |
| Charts don't load | Check browser console for errors |
| Models take > 1 min to train | Normal on first run; check Python logs |
| Numbers don't format | Verify browser locale settings |
| Dark theme not applied | Clear browser cache, hard refresh |
| Route selector empty | Check if models trained successfully |

---

## Final Sign-Off

When all checklist items are complete:

- **Date Verified**: ___________
- **Verified By**: ___________
- **Status**: ✅ READY FOR PRODUCTION

