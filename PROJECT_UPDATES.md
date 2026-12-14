# Portfolio project updates

This log summarizes completed repository revisions. Dates are the Git commit dates; multiple changes on one date represent separate iterations. Each project remains a public-data practice case study or, for healthcare operations, a synthetic-data exercise.

## December 13, 2026

- Added Power Query and DAX source components, report theme, implementation instructions and data-backed SVG dashboard previews for healthcare and e-commerce. Native Power BI execution remains pending.
- Hiring-manager review: reorganized the homepage around business questions and inspectable deliverables; added a summary consistency checker and stakeholder decision briefs with proposed measurement plans. No realized business impact is claimed.

## October 13, 2026

- **E-commerce:** Added checks for documented visitor categories, Boolean weekend values, positive traffic codes, and nonnegative product-page counts before segment analysis.
- **Washington EV:** Added a saved snapshot summary and changed the chart builder to read the summary instead of embedding chart figures in code. The checked-in values describe the September 28 snapshot; the large source CSV is not included, so this update does not claim a fresh recalculation.
- **NYC 311:** Added a guard that rejects invalid creation dates or records outside the June 1–7 cohort before metrics are calculated.
- **Digital care operations:** Revised the SQL scorecard to evaluate whether any member event falls within each milestone window, matching the Python member-level logic when multiple events exist.

## October 7, 2026

- **NYC 311:** Added a descriptor-filtered pothole closure-time analysis with a separate retrieval date, reproducible summaries, SQL checks, and a dedicated visualization.

## October 6, 2026

- **E-commerce:** Connected the scorecard charts to computed summaries so the visuals can be regenerated from the included session data.

## October 4, 2026

- **Digital care operations:** Added a deterministic synthetic member/event dataset, mature-cohort scorecard, SQL checks, and an Excel workbook. All operational measures are explicitly illustrative.

## October 2, 2026

- **Washington EV:** Added data-quality checks and a second-stage market-screening plan, distinguishing registration counts from adoption rates and charging need.

## October 1, 2026

- **E-commerce:** Added visitor-specific weekend comparisons and a common-traffic-mix comparison. The adjusted descriptive gap is smaller than the raw gap, and neither comparison is presented as causal.

## September 28, 2026

- Added visual summaries and the initial e-commerce, Washington EV, and NYC 311 practice analyses.
