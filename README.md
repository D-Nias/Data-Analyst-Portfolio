# David L. Nias | Data Analyst Portfolio

My background in healthcare, logistics and sales shapes the questions I ask about staffing, follow-up and customer behavior. These four projects use SQL, Python, Excel and Power BI to explore those decisions.

## Case studies

| Project | Finding | Explore |
| --- | --- | --- |
| E-commerce conversion | Returning visitors purchased at **13.93%** versus **24.91%** for new visitors. The gap narrowed to **8.25 percentage points** after traffic-mix standardization. | [Case study](ecommerce/README.md) · [Dashboard preview](power-bi/ecommerce/dashboard-preview.svg) |
| Healthcare operations | **442 of 720** fictional members had a completed first-week contact. Employer had the lower contact rate. Direct accounted for **191 of 278** missed contacts. | [Case study](healthcare-ops/README.md) · [Dashboard preview](power-bi/healthcare/dashboard-preview.svg) · [Excel scorecard](healthcare-ops/outputs/01a0e95f-1c5a-7e80-94bb-cdfd7e7facc1/member-care-scorecard.xlsx) |
| NYC 311 operations | Damaged Tree requests had a **47.77-hour median** and **358.05-hour 90th percentile** among requests with valid closure times. Close-date coverage was **83.98%**. | [Case study](nyc-311/README.md) · [Request chart](nyc-311/chart.svg) |
| Washington EV registry | King, Snohomish, and Pierce counties held **69.29%** of Washington's registered EVs in the snapshot, a starting point for charging-market research. | [Case study](washington-ev/README.md) · [Registry chart](washington-ev/chart.svg) |

## Featured analysis

[![Purchase rates by visitor type and product-page depth](power-bi/ecommerce/dashboard-preview.svg)](ecommerce/README.md)

Returning visitors accounted for **85.6% of sessions**. I would start by reviewing how they resume shopping. The traffic-adjusted comparison covers 10,750 sessions across eight traffic types, so it also changes which sessions enter the analysis.

[Open the e-commerce report](power-bi/ecommerce/Ecommerce-Purchase-Behavior.pbix) · [Review the traffic comparison](ecommerce/README.md)

## Technical work

| Skill | Example |
| --- | --- |
| SQL | [Healthcare joins, CTEs and cohort measures](healthcare-ops/queries.sql) |
| Python | [E-commerce quality checks, segmentation and traffic standardization](ecommerce/analyze.py) |
| Excel | [Healthcare scorecard with formulas](healthcare-ops/outputs/01a0e95f-1c5a-7e80-94bb-cdfd7e7facc1/member-care-scorecard.xlsx) |
| Power BI | [Power Query, DAX, model design and Desktop build instructions](power-bi/README.md) |
| Decision support | [Stakeholder briefs with follow-up analyses and tests](power-bi/decision-briefs.md) |

[Open the healthcare report](power-bi/healthcare/Member-Engagement-Scorecard.pbix) · [Explore both reports and check their results](power-bi/README.md)

These are independent practice projects. Healthcare uses synthetic data. Each case study documents its data source, definitions, and limitations. The Washington EV analysis includes a saved summary and reproduction instructions. The original large CSV is omitted.

[Project update history](PROJECT_UPDATES.md)
