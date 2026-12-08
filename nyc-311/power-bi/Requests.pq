let
    Source = Csv.Document(File.Contents("C:\\path\\to\\requests_2026_06_01_to_07.csv"), [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    Typed = Table.TransformColumnTypes(Headers, {{"unique_key", type text}, {"created_date", type datetime}, {"closed_date", type datetime}, {"complaint_type", type text}, {"borough", type text}}),
    Cohort = Table.SelectRows(Typed, each [created_date] >= #datetime(2026,6,1,0,0,0) and [created_date] < #datetime(2026,6,8,0,0,0)),
    Duration = Table.AddColumn(Cohort, "closure_hours", each if [closed_date] = null then null else Duration.TotalHours([closed_date] - [created_date]), type nullable number),
    ValidDuration = Table.AddColumn(Duration, "valid_closure_hours", each if [closure_hours] = null or [closure_hours] < 0 then null else [closure_hours], type nullable number)
in
    ValidDuration
