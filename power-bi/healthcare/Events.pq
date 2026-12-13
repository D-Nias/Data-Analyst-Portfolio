let
    Source = Csv.Document(Web.Contents("https://raw.githubusercontent.com/D-Nias/Data-Analyst-Portfolio/main/healthcare-ops/data/events.csv"), [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    Typed = Table.TransformColumnTypes(Headers, {{"event_id", type text}, {"member_id", type text}, {"event_type", type text}, {"event_date", type date}}, "en-US")
in
    Typed
