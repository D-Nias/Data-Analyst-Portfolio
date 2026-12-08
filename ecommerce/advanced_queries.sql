-- SQLite 3.25+; import the original CSV as sessions, normalizing Revenue to 0/1.
-- Session rows are retained even when feature values repeat.
-- Rank traffic sources by sessions, breaking ties by TrafficType.
WITH source_rates AS (
  SELECT TrafficType, COUNT(*) AS sessions, SUM(Revenue) AS purchases,
         1.0 * SUM(Revenue) / COUNT(*) AS purchase_rate
  FROM sessions GROUP BY TrafficType
)
SELECT TrafficType, sessions, purchases, ROUND(100*purchase_rate,2) AS purchase_rate_pct,
       DENSE_RANK() OVER (ORDER BY purchase_rate DESC) AS rate_rank,
       SUM(sessions) OVER (ORDER BY sessions DESC, TrafficType ROWS UNBOUNDED PRECEDING) AS cumulative_sessions
FROM source_rates
ORDER BY sessions DESC, TrafficType;

-- Monthly visitor rates and the change from each visitor group's previous observed month.
-- Calendar order is explicit because source Month strings do not sort chronologically.
WITH monthly AS (
 SELECT CASE Month WHEN 'Feb' THEN 2 WHEN 'Mar' THEN 3 WHEN 'May' THEN 5
                   WHEN 'June' THEN 6 WHEN 'Jul' THEN 7 WHEN 'Aug' THEN 8
                   WHEN 'Sep' THEN 9 WHEN 'Oct' THEN 10 WHEN 'Nov' THEN 11
                   WHEN 'Dec' THEN 12 END AS month_num,
        Month, VisitorType, COUNT(*) AS sessions,
        1.0*SUM(Revenue)/COUNT(*) AS rate
 FROM sessions
 WHERE VisitorType IN ('New_Visitor','Returning_Visitor')
 GROUP BY Month, VisitorType
)
SELECT Month, VisitorType, sessions, ROUND(100*rate,2) AS rate_pct,
       ROUND(100*(rate-LAG(rate) OVER (PARTITION BY VisitorType ORDER BY month_num)),2) AS change_from_prior_observed_month_pp
FROM monthly ORDER BY month_num, VisitorType;

-- Within traffic type, compare visitor rates only where both groups have >=30 sessions.
WITH strata AS (
 SELECT TrafficType, VisitorType, COUNT(*) AS sessions, SUM(Revenue) AS purchases
 FROM sessions WHERE VisitorType IN ('New_Visitor','Returning_Visitor')
 GROUP BY TrafficType, VisitorType
), paired AS (
 SELECT TrafficType,
 MAX(CASE WHEN VisitorType='New_Visitor' THEN sessions END) AS new_n,
 MAX(CASE WHEN VisitorType='New_Visitor' THEN purchases END) AS new_buy,
 MAX(CASE WHEN VisitorType='Returning_Visitor' THEN sessions END) AS returning_n,
 MAX(CASE WHEN VisitorType='Returning_Visitor' THEN purchases END) AS returning_buy
 FROM strata GROUP BY TrafficType
)
SELECT TrafficType, new_n, returning_n,
 ROUND(100.0*new_buy/new_n,2) AS new_rate_pct,
 ROUND(100.0*returning_buy/returning_n,2) AS returning_rate_pct,
 ROUND(100.0*new_buy/new_n-100.0*returning_buy/returning_n,2) AS gap_pp
FROM paired WHERE new_n>=30 AND returning_n>=30 ORDER BY gap_pp DESC;
