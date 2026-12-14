# David L Nias | Data Analyst Portfolio

**Business intelligence · SQL · Python · Excel · Power BI development**

I focus on turning operational and commercial data into clear, defensible decisions: defining the right KPI, checking source quality, explaining what the numbers mean, and identifying the next action. My professional background spans healthcare operations, logistics supervision, sales, and software entrepreneurship.

## Start here

| Case study | Business question | Evidence and deliverables |
|---|---|---|
| [Healthcare operations](healthcare-ops/README.md) | Are members receiving timely follow-up? | 720 fictional members; cohort-based KPI model, SQL, Python, [Excel scorecard](healthcare-ops/outputs/01a0e95f-1c5a-7e80-94bb-cdfd7e7facc1/member-care-scorecard.xlsx), [BI preview](power-bi/healthcare/dashboard-preview.svg) |
| [E-commerce conversion](ecommerce/README.md) | Where should a commerce team investigate conversion friction? | 12,330 sessions; 10.98 pp raw visitor gap, 8.25 pp after traffic-mix standardization; SQL, Python, [BI preview](power-bi/ecommerce/dashboard-preview.svg) |
| [NYC 311 operations](nyc-311/README.md) | Where do workload and closure-time tails warrant investigation? | 80,941 requests; volume, closure coverage, median and P90 analysis; SQL and Python |
| [Washington EV registry](washington-ev/README.md) | Which markets merit further charging-demand research? | 298,916 Washington EV registrations; county concentration and market-screening framework; SQL and Python |

## Featured analytics dashboards

[![Healthcare dashboard preview](power-bi/healthcare/dashboard-preview.svg)](power-bi/README.md#healthcare-operations--member-engagement-scorecard)

[![E-commerce dashboard preview](power-bi/ecommerce/dashboard-preview.svg)](power-bi/README.md#e-commerce--purchase-behavior)

[Power BI implementation kit](power-bi/README.md) — Power Query M, DAX, model relationships, report theme and reconciliation targets. The visuals are static, data-backed previews, not native Power BI screenshots; Desktop validation and PBIX files remain pending.

[Stakeholder decision briefs](power-bi/decision-briefs.md) · [KPI validation script](power-bi/validate_kpis.py)

## Technical evidence

| Competency | Inspect the work |
|---|---|
| SQL: joins, CTEs, conditional aggregation | [Healthcare queries](healthcare-ops/queries.sql) |
| Python: cleaning, segmentation and reproducible KPIs | [E-commerce analyzer](ecommerce/analyze.py) |
| Excel: formula-driven reporting | [Member scorecard workbook](healthcare-ops/outputs/01a0e95f-1c5a-7e80-94bb-cdfd7e7facc1/member-care-scorecard.xlsx) |
| BI: measures, transformations and filter context | [DAX](power-bi/healthcare/measures.dax) · [Power Query](power-bi/healthcare/Members.pq) |
| Data quality and analytical judgment | [NYC closure coverage and limitations](nyc-311/README.md#quality-and-interpretation-checks) |

## Reproducibility and scope

Each case study includes its source, KPI definitions, limitations and reproduction instructions. Three projects use public datasets; healthcare uses explicitly synthetic data. These are independent practice analyses, not client or employer engagements. The original Washington CSV is omitted due to its size; its saved summary is included, but the original snapshot cannot be independently recalculated from this repository alone.

[Project update history](PROJECT_UPDATES.md)
