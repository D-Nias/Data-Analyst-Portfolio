let
    Source = Csv.Document(Web.Contents("https://raw.githubusercontent.com/D-Nias/Data-Analyst-Portfolio/main/healthcare-ops/data/members.csv"), [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    Typed = Table.TransformColumnTypes(Headers, {{"member_id", type text}, {"enrollment_date", type date}, {"channel", type text}, {"care_team", type text}}, "en-US")
in
    Typed
