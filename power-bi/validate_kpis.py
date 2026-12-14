"""Check the committed dashboard KPI summaries; no third-party dependencies.
Run from any directory: python power-bi/validate_kpis.py
This does not execute Power BI or independently recalculate the raw CSVs.
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
h = json.loads((ROOT / "healthcare-ops/summary.json").read_text())
e = json.loads((ROOT / "ecommerce/summary.json").read_text())

def equal(actual, expected, label):
    if actual != expected:
        raise ValueError(f"{label}: {actual} != {expected}")
    print(f"PASS: {label}")

def rate(numerator, denominator, expected, precision, label):
    equal(round(100 * numerator / denominator, precision), expected, label)

for key in ("activation", "day30", "day60"):
    metric = h[key]
    for field in ("eligible", "completed"):
        equal(sum(g[key][field] for g in h["by_channel"].values()), metric[field], f"{key} {field} by channel")
    rate(metric["completed"], metric["eligible"], metric["rate_pct"], 1, f"{key} rate")
    for channel, group in h["by_channel"].items():
        m = group[key]
        rate(m["completed"], m["eligible"], m["rate_pct"], 1, f"{channel} {key} rate")

equal(sum(h["monthly_enrollments"].values()), h["total_members"], "monthly enrollments")

for group_name in ("visitor_types", "product_page_bands"):
    group = e[group_name]
    equal(sum(v["sessions"] for v in group.values()), e["session_count"], f"{group_name} sessions")
    equal(sum(v["purchasing_sessions"] for v in group.values()), e["purchasing_session_count"], f"{group_name} purchases")
    for name, v in group.items():
        rate(v["purchasing_sessions"], v["sessions"], v["purchase_rate_pct"], 2, f"{group_name}: {name}")

rate(e["purchasing_session_count"], e["session_count"], e["overall_purchase_rate_pct"], 2, "overall purchase rate")
print("Summary consistency checks passed. Native Power BI validation remains separate.")
