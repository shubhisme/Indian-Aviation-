# Run Commands

## Place Your CSV File First

Put your CSV file at:
```
c:\Users\Shubh\Desktop\shubh only\aviation\Indian-Aviation-\python\data\flights.csv
```

The CSV must have these columns:
- Airline
- FlightNumber
- Origin
- Destination
- daysOfWeek
- ScheduledDepartureTime
- ScheduledArrivalTime
- Timezone
- ValidFrom
- ValidTo
- LastUpdated

---

## Terminal 1: Frontend

```bash
cd "c:\Users\Shubh\Desktop\shubh only\aviation\Indian-Aviation-"
npm install
npm run dev
```

Then open: http://localhost:3000

## Terminal 2: Backend

```bash
cd "c:\Users\Shubh\Desktop\shubh only\aviation\Indian-Aviation-\python"
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**Done.** Both servers will be running.

