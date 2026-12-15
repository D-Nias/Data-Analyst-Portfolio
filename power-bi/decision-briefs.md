# Decision briefs | From analysis to action

These practice projects demonstrate decision support, not realized business impact. Proposed experiments and thresholds are future work.

## Healthcare operations: improve timely contact

**Audience:** Care operations manager. **Decision:** Investigate first-contact workflow before allocating outreach capacity.

- The fictional Employer cohort has 87 of 209 eligible members without timely first contact; Direct has 191 of 511. Direct accounts for 68.7% of missed contacts. Review Direct when planning outreach capacity and Employer when investigating the lower rate.
- In a live program, reconcile enrollment timestamps and contact event completeness, then segment by team, enrollment week and workload.
- If the pattern persists, pilot a first-week outreach queue with an assigned owner and monitor contact completion, contact attempts per member and staff workload. Set a target before the pilot and compare groups with the same follow-up window.
- Do not combine milestone rates into a funnel: each has a different denominator. Do not infer clinical outcomes.

[Dashboard](healthcare/dashboard-preview.svg) · [Data definitions](../healthcare-ops/data_dictionary.md) · [SQL](../healthcare-ops/queries.sql)

## E-commerce: investigate returning-visitor friction

**Audience:** E-commerce product manager. **Decision:** Prioritize discovery research and a controlled test rather than immediately reallocating acquisition spend.

- The raw purchase-rate gap is 10.98 percentage points; common traffic-mix standardization reduces it to 8.25 points. Traffic codes are anonymous and a category reverses the overall pattern.
- Request device, journey-step, transaction and acquisition-cost data to isolate plausible friction. Review returning-user navigation and cart re-entry.
- Test one change with randomized assignment where feasible, a pre-specified primary purchase-rate metric, sufficient sample size and guardrails such as order value and bounce rate.
- No revenue or ROI estimate is supported by the source dataset; the observed gap is not an expected treatment effect.

[Dashboard](ecommerce/dashboard-preview.svg) · [Analysis](../ecommerce/README.md) · [SQL](../ecommerce/queries.sql)

## Technical handoff

Run the [summary validation script](validate_kpis.py) before consuming committed KPI summaries. Follow the [Power BI implementation instructions](README.md) for native report validation. In a production deployment, add a versioned data contract, refresh monitoring, access controls and an accountable KPI owner.
