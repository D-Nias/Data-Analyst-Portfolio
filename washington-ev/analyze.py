"""Analyze a dated Washington EV registry snapshot (Python standard library)."""
import csv
import json
import sys
from collections import Counter
from datetime import date
from pathlib import Path

path = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).parent / "data" / "ev_population.csv"
if not path.exists():
    raise SystemExit("Download the source CSV from https://data.wa.gov/d/f6w7-q2d2 into data/ev_population.csv")
if len(sys.argv) > 3:
    raise SystemExit("Usage: python analyze.py [csv_path] [snapshot_date YYYY-MM-DD]")
snapshot_date = None
if len(sys.argv) == 3:
    try:
        snapshot_date = date.fromisoformat(sys.argv[2]).isoformat()
    except ValueError as error:
        raise SystemExit("snapshot_date must use YYYY-MM-DD") from error

all_rows = 0
wa_rows = 0
ids = set()
types = Counter()
counties = Counter()
makes = Counter()
years = Counter()
with path.open(newline="", encoding="utf-8-sig") as source:
    reader = csv.DictReader(source)
    required_columns = {
        "State", "DOL Vehicle ID", "Electric Vehicle Type", "County", "Make", "Model Year"
    }
    missing_columns = required_columns - set(reader.fieldnames or [])
    if missing_columns:
        raise SystemExit(f"Source CSV is missing required columns: {', '.join(sorted(missing_columns))}")
    missing_ids = 0
    repeated_id_rows = 0
    missing_counties = 0
    missing_vehicle_types = 0
    for row in reader:
        all_rows += 1
        if row["State"].strip() != "WA":
            continue
        wa_rows += 1
        vehicle_id = row["DOL Vehicle ID"].strip()
        county = row["County"].strip()
        vehicle_type = row["Electric Vehicle Type"].strip()
        if not vehicle_id:
            missing_ids += 1
        elif vehicle_id in ids:
            repeated_id_rows += 1
        else:
            ids.add(vehicle_id)
        missing_counties += not bool(county)
        missing_vehicle_types += not bool(vehicle_type)
        types[vehicle_type] += 1
        counties[county] += 1
        makes[row["Make"]] += 1
        years[row["Model Year"]] += 1

print("Source rows:", all_rows)
print("Washington rows:", wa_rows)
print("Unique WA DOL vehicle IDs:", len(ids))
print("Washington rows missing DOL vehicle ID:", missing_ids)
print("Repeated nonblank DOL vehicle ID rows:", repeated_id_rows)
print("Washington rows missing county:", missing_counties)
print("Washington rows missing vehicle type:", missing_vehicle_types)
print("Vehicle types:", types.most_common())
print("Top counties:", counties.most_common(10))
print("Top makes:", makes.most_common(10))
print("Model years 2023-2027:", [(y, years[str(y)]) for y in range(2023, 2028)])
bev_count = types["Battery Electric Vehicle (BEV)"]
phev_count = types["Plug-in Hybrid Electric Vehicle (PHEV)"]
top_three_counties = [
    {"county": county, "registered_evs": count}
    for county, count in counties.most_common(3)
]
top_three_count = sum(item["registered_evs"] for item in top_three_counties)
print("BEV share:", round(100 * bev_count / wa_rows, 2), "%")
print("Top-three county share:", round(100 * top_three_count / wa_rows, 2), "%")
print("Top-five county share:", round(100 * sum(n for _, n in counties.most_common(5)) / wa_rows, 2), "%")

summary = {
    "source": "Washington State Department of Licensing Electric Vehicle Population Data",
    "snapshot_date": snapshot_date,
    "source_rows": all_rows,
    "washington_rows": wa_rows,
    "unique_vehicle_ids": len(ids),
    "battery_electric_vehicles": bev_count,
    "plug_in_hybrid_vehicles": phev_count,
    "battery_electric_share_pct": round(100 * bev_count / wa_rows, 2),
    "top_three_counties": top_three_counties,
    "top_three_county_share_pct": round(100 * top_three_count / wa_rows, 2),
    "quality": {
        "out_of_state_rows_excluded": all_rows - wa_rows,
        "missing_vehicle_ids": missing_ids,
        "repeated_vehicle_id_rows": repeated_id_rows,
        "missing_counties": missing_counties,
        "missing_vehicle_types": missing_vehicle_types,
    },
}
(Path(__file__).parent / "summary.json").write_text(
    json.dumps(summary, indent=2) + "\n", encoding="utf-8"
)
print("Wrote summary.json")
