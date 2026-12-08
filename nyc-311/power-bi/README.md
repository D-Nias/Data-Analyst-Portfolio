# NYC 311 Power BI build kit

**Status:** Source model, Power Query, and DAX supplied; no native .pbix is claimed. Power BI Desktop is installed and running on the owner's Windows machine, but this session cannot control its elevated window. Open Desktop normally and build the report from these files.

## Build

1. In Power BI Desktop, choose Get data > Blank query > Advanced Editor. Paste `Requests.pq` and change the CSV path to the local copy of `data/requests_2026_06_01_to_07.csv`. Name the query Requests.
2. Close & Apply. Set `created_date` and `closed_date` to Date/Time. Keep one request per `unique_key`.
3. Add measures from `measures.dax`. Use complaint_type on chart axes and borough as a slicer. Suggested pages: workload (request count, share, daily arrivals); closure (coverage, median, P90 by complaint); quality (invalid duration and open request counts).
4. Use the same June 1–7, 2026 creation cohort. Show close-date coverage beside duration metrics. A closed timestamp records administrative closure, not physical repair.

The included full cohort has no descriptor, so use the separately included pothole extract for that cut. Do not silently append it to Requests because it overlaps the full cohort and was retrieved later.
