# Power BI reports

Open either PBIX in Power BI Desktop to explore the imported data. The images below are static summaries with additional analysis. Each Desktop report contains KPI cards, a clustered bar chart, a detail table and a slicer.

## E-commerce purchase behavior

[Open the editable report](ecommerce/Ecommerce-Purchase-Behavior.pbix) · [Read the case study](../ecommerce/README.md)

Select **August (Aug)** in the month slicer. The table should show 76 purchasing sessions out of 433, or **17.55%**. Clear the selection to restore 1,908 out of 12,330, or **15.47%**. Use the table for exact counts because the cards abbreviate thousands.

![Purchase rates for returning, new and other visitors alongside the product-page bands](ecommerce/dashboard-preview.svg)

The bar chart compares purchase rates. The table shows why the lower rate matters for returning visitors. They accounted for 10,551 sessions and 1,470 purchases. The raw gap compares all new and returning sessions. The [Python analysis](../ecommerce/analyze.py) restricts the adjusted comparison to eight traffic types and applies the same traffic weights to both groups.

## Healthcare member engagement

[Open the editable report](healthcare/Member-Engagement-Scorecard.pbix) · [Read the case study](../healthcare-ops/README.md)

Select **TEAM-01** to see 67 first-week contacts among 123 members (54.5%). Clear the filter to restore the full synthetic cohort. Compare the channel rows to see how the ordering changes between activation and day 60.

![First-week completion by enrollment channel and monthly enrollment counts](healthcare/dashboard-preview.svg)

| Milestone | Observation window after enrollment | Completed | Eligible | Rate |
| --- | --- | ---: | ---: | ---: |
| First coach contact | Days 0–7 | 442 | 720 | 61.4% |
| Day 30 check-in | Days 28–37 | 485 | 691 | 70.2% |
| Day 60 activity | Days 60–74 | 366 | 576 | 63.5% |

Members enter each denominator once the full observation window has elapsed by September 30, 2026. A member can complete a later milestone even if an earlier one was missed.

## Refresh and rebuild

The PBIX files include imported data. If the folder moves, use **Transform data → Data source settings → Change Source** to point each file at its local CSV before refreshing.

| Table | Input | Power Query | Calculations |
| --- | --- | --- | --- |
| Sessions | [Shopping sessions](../ecommerce/data/online_shoppers_intention.csv) | [Sessions.pq](ecommerce/Sessions.pq) | [Commerce DAX](ecommerce/measures.dax) |
| Members | [Members](../healthcare-ops/data/members.csv) | [Members.pq](healthcare/Members.pq) | [Healthcare DAX](healthcare/measures.dax) |
| Events | [Events](../healthcare-ops/data/events.csv) | [Events.pq](healthcare/Events.pq) | Filtered by Members |

To rebuild from a blank report, create a text parameter named `PortfolioRoot` with the absolute path of the portfolio folder. Paste each relevant query into Advanced Editor and use the table names above. For healthcare, create a single-direction one-to-many relationship from Members to Events on `member_id`. Add each measure separately and format rates as percentages.

The saved commerce model uses the labels **Purchased**, **Visitor Type**, **Product Pages** and **Traffic Type**. The rebuild queries below use the same labels. The DAX file includes optional visitor-gap measures and page bands. For those extensions, add the two calculated columns and sort Product Page Band by Product Page Band Order. The saved report shows the visitor comparison. The product-page chart appears in the static summary.

## Checks and design

Both reports were refreshed and the slicer cases above were tested in Desktop. Run `python power-bi/validate_kpis.py` to check summary consistency and `node power-bi/render-previews.mjs` to regenerate the static summaries from the repository root. The [theme](theme.json) is available for additional styling. [Decision briefs](decision-briefs.md) describe the follow-up work.
