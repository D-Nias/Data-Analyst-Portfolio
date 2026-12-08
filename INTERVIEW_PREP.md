# Portfolio interview prep

## Opening (about 45 seconds)

I build decision-focused analyses with explicit KPI definitions, data checks, and limitations. In this portfolio, I use public e-commerce, EV, and NYC 311 data, plus a clearly synthetic care-operations example. Each case study connects a finding to a next investigation or test.

## Project prompts

**E-commerce:** Define the grain as one session and conversion as Revenue TRUE / sessions. Explain the 10.98-point raw new-versus-returning gap, then the 8.25-point gap after common traffic-mix weighting. This is descriptive, not causal. Next step: examine returning-visitor journeys and run a controlled test.

**NYC 311:** Start with the June 1–7, 2026 creation cohort. Explain why 80,941 unique requests, close-date coverage, median closure hours, and P90 belong together. Negative durations are excluded from duration statistics. Administrative closure is not proof of completed physical work.

**Washington EV:** State that registrations are a stock, not charging sessions or demand. The top three counties account for 69.29% of the snapshot. Combine registrations with charger availability, utilization, and growth before siting investments.

**Healthcare operations:** Say clearly that all records are synthetic. Explain mature denominators for 7-day contact, day-30 check-in, and day-60 activity. Show how member and event keys are checked. These are workflow touchpoints, not health outcomes.

## Technical questions to rehearse

1. Why retain identical e-commerce feature vectors? They are not proven duplicate sessions.
2. Why use a window function? Ranking traffic sources and comparing a visitor segment with its prior observed month need row context across aggregated results.
3. What changes if an open 311 ticket closes later? Coverage and duration statistics can change; the extract is a dated snapshot.
4. Why use cohort maturity? A member cannot miss a day-60 milestone before the full observation window ends.
5. How would you validate a dashboard? Reconcile source row counts and keys, recalculate sampled KPIs independently, test filters, and check definitions with owners.

## Honest handoff

The Power BI folder is a build kit, not a saved native report. The healthcare workbook should be reviewed as an editable demonstration using synthetic records. Do not present either as production reporting.
