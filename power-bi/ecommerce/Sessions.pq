let
    Source = Csv.Document(Web.Contents("https://raw.githubusercontent.com/D-Nias/Data-Analyst-Portfolio/main/ecommerce/data/online_shoppers_intention.csv"), [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    Typed = Table.TransformColumnTypes(Headers, {{"Revenue", type logical}, {"Weekend", type logical}, {"VisitorType", type text}, {"Month", type text}, {"ProductRelated", Int64.Type}, {"TrafficType", Int64.Type}}, "en-US")
in
    Typed
