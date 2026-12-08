"""
Generate sample aviation data for testing without the full Kaggle dataset.
This creates a small but realistic CSV for local development.
"""

import pandas as pd
import numpy as np
from datetime import datetime, timedelta

# Airlines
airlines = ["IndiGo", "Air India", "SpiceJet", "Vistara", "Alliance Air", "GoAir"]

# Airport codes
airports = ["DEL", "BOM", "BLR", "HYD", "COK", "MAA", "PNQ", "AMD", "DXB", "CGO"]

# Generate data
records = []
flight_num = 1

np.random.seed(42)

for _ in range(500):
    airline = np.random.choice(airlines)
    origin = np.random.choice(airports)
    destination = np.random.choice([a for a in airports if a != origin])
    
    # Days of week
    days_options = [
        "Daily",
        "Mon,Tue,Wed,Thu,Fri",
        "Sat,Sun",
        "Mon,Wed,Fri",
        "Tuesday,Thursday",
        "1234567",
        "Mon-Fri",
    ]
    days_of_week = np.random.choice(days_options)
    
    # Times
    dep_hour = np.random.randint(5, 23)
    dep_min = np.random.choice([0, 15, 30, 45])
    arr_hour = (dep_hour + np.random.randint(1, 7)) % 24
    arr_min = np.random.choice([0, 15, 30, 45])
    
    dep_time = f"{dep_hour:02d}:{dep_min:02d}"
    arr_time = f"{arr_hour:02d}:{arr_min:02d}"
    
    # Validity period
    valid_from = datetime(2020, 1, 1) + timedelta(days=np.random.randint(0, 365))
    valid_to = valid_from + timedelta(days=np.random.randint(100, 2000))
    valid_to = min(valid_to, datetime(2025, 12, 31))
    
    # Last updated
    last_updated = valid_to - timedelta(days=np.random.randint(0, 30))
    
    records.append({
        "Airline": airline,
        "FlightNumber": f"{airline[:2].upper()}{flight_num:03d}",
        "Origin": origin,
        "Destination": destination,
        "daysOfWeek": days_of_week,
        "ScheduledDepartureTime": dep_time,
        "ScheduledArrivalTime": arr_time,
        "Timezone": "IST",
        "ValidFrom": valid_from.strftime("%Y-%m-%d"),
        "ValidTo": valid_to.strftime("%Y-%m-%d"),
        "LastUpdated": last_updated.strftime("%Y-%m-%d"),
    })
    
    flight_num += 1

df = pd.DataFrame(records)

# Save to CSV
output_path = "data/flights.csv"
df.to_csv(output_path, index=False)
print(f"Generated {len(df)} records to {output_path}")
print(df.head(10))
