# David L Nias — Data Analytics Portfolio

Four portfolio case studies focused on business decisions, reproducible calculations, data quality, and clear limits on what the evidence can support. Three use public datasets; one uses clearly labeled synthetic data to demonstrate a healthcare operations scorecard.

[See the dated project update log](PROJECT_UPDATES.md) for completed iterations across all four case studies.

| Project | Decision question | Key result |
| --- | --- | --- |
| [E-commerce purchase behavior](ecommerce/README.md) | Where should a commerce team investigate purchase-rate improvement? | New visitors purchased at 24.91% versus 13.93% for returning visitors; the difference narrows to 8.25 points after a common traffic-mix check. |
| [Washington EV registry](washington-ev/README.md) | Which markets warrant deeper charging-demand research? | King, Snohomish, and Pierce hold 69.29% of Washington's registered EVs in the snapshot. |
| [NYC 311 service operations](nyc-311/README.md) | Which request types drive workload and long closure tails? | Illegal Parking led volume at 13,694 requests; long-cycle categories show much higher medians and 90th percentiles. |
| [Digital care operations scorecard](healthcare-ops/README.md) | Are onboarding and early member touchpoints happening on time? | Demonstrates mature-cohort KPI reporting, channel segmentation, SQL, and data-quality checks using synthetic data. |

## Power BI report development

[Power BI source components and report specifications](power-bi/README.md) extend the healthcare and e-commerce case studies with Power Query M, DAX measures, a report theme, visual layouts, and KPI reconciliation targets. Two data-backed dashboard previews are available below; native Desktop validation and PBIX reports are pending.

[![Healthcare dashboard preview](power-bi/healthcare/dashboard-preview.svg)](power-bi/README.md#healthcare-operations--member-engagement-scorecard)

[![E-commerce dashboard preview](power-bi/ecommerce/dashboard-preview.svg)](power-bi/README.md#e-commerce--purchase-behavior)

## How to read these projects

Each project page opens with a chart and an executive brief, then explains the KPI definitions, checks, recommendation, limitations, and reproduction steps. Python analyses use only the standard library; SQL examples show the core grouping and validation logic. Standalone HTML pages provide a presentation view.

The e-commerce and NYC 311 projects calculate KPIs from their included data and regenerate visuals from computed summaries. The Washington EV analyzer writes `summary.json`, and root-level `build_charts.py` renders its chart from that summary. The healthcare-operations project generates its own fictional dataset and scorecard; its `analyze.py` reproduces the calculations, with SQL checks using the same member-level event-window rules.

These are practice analyses, not client or employer work. Public-data sources and licenses are credited in their respective READMEs; the healthcare-operations dataset is synthetic and clearly labeled. The Washington source CSV is omitted because it is about 82 MB; its download instructions are included. No personal contact information is stored here.
