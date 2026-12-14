# Power BI report development | Portfolio extension

This folder contains Power Query M, DAX, and a reusable report theme for two existing case studies. These are source components and report specifications, not finished PBIX files. Static dashboard previews below are generated from existing case-study summary data, not Power BI screenshots. Native Desktop execution and validation are pending.

## Build in Power BI Desktop

1. Open a blank report. In Transform data, create a blank query for each .pq file in the chosen project folder. Paste its contents into Advanced Editor and name the query exactly as the filename (without .pq). The queries read public CSVs already in this repository; use anonymous authentication if prompted.
2. Close & Apply. For healthcare, create a one-to-many active relationship from Members[member_id] to Events[member_id], single-direction filtering from Members. For commerce, use the single Sessions table.
3. Add each DAX measure individually using New measure; for commerce add the two explicitly labeled calculated columns using New column. Sort Product Page Band by Product Page Band Order.
4. Format rate measures as percentages (one or two decimals); format Visitor Gap (pp) as a decimal number. Import theme.json through View > Themes > Browse for themes.
5. Build the report pages below, reconcile the unfiltered figures, and save the report as a PBIX locally.

## Healthcare operations — member engagement scorecard

![Healthcare dashboard preview](healthcare/dashboard-preview.svg)

Source: [synthetic healthcare case study](../healthcare-ops/README.md). All data is fictional. Snapshot: September 30, 2026. Each milestone uses its own matured cohort; do not present these rates as a sequential conversion funnel.

| Visual | Fields |
|---|---|
| KPI cards | Enrolled Members, Activation Rate, Day 30 Rate, Day 60 Rate |
| Clustered bar chart | Members[channel], three rate measures |
| Matrix | Members[care_team], eligible/completed/rate measures for each milestone |
| Enrollment trend | Members[enrollment_date] at month granularity, Enrolled Members |
| Slicers | Members[channel], Members[care_team], Members[enrollment_date] |

Reconcile against [Python summary](../healthcare-ops/summary.json): 720 enrolled, activation 442/720 (61.4%), day 30 485/691 (70.2%), day 60 366/576 (63.5%). Direct activation 320/511; Employer day 60 119/173. Test these slicer selections independently and clear filters before checking totals. Zero eligible should yield blank rate.

## E-commerce — purchase behavior

![E-commerce dashboard preview](ecommerce/dashboard-preview.svg)

Source: [UCI dataset case study](../ecommerce/README.md). Revenue is a Boolean purchase indicator, not a monetary amount.

| Visual | Fields |
|---|---|
| KPI cards | Sessions Count, Purchasing Sessions, Purchase Rate, Visitor Gap (pp) |
| Clustered bar chart | VisitorType, Purchase Rate |
| Column chart | Product Page Band, Purchase Rate |
| Matrix | VisitorType, Weekend, Sessions Count, Purchase Rate |
| Slicers | Month, Weekend, TrafficType, VisitorType |

Reconcile against [Python summary](../ecommerce/summary.json): 12,330 sessions, 1,908 purchases, 15.47% overall; new 24.91%, returning 13.93%, unadjusted gap 10.98 percentage points. Gap compares visitor groups regardless of visitor-type selection, while respecting other filters. The adjusted traffic-mix gap in the original case study is not implemented here. Retain identical feature rows because no session identifier establishes duplication. Associations are descriptive, not causal.

## Stakeholder handoff and quality checks

[Decision briefs](decision-briefs.md) connect the metrics to proposed operational actions and experiments. Run `python power-bi/validate_kpis.py` from the repository root to check committed summary totals and rates. This is a summary consistency check, not a Power BI execution test.

## Validation status

Expected values above are from the existing reproducible analyses. Power BI refresh, measure evaluation, visual interactions, and PBIX export have not been executed. Before publication, validate each in Desktop, capture screenshots, and add the completed report files. 
