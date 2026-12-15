let
    Source = Csv.Document(File.Contents(Text.TrimEnd(PortfolioRoot, {"\", "/"}) & "\ecommerce\data\online_shoppers_intention.csv"), [Delimiter=",", Encoding=65001, QuoteStyle=QuoteStyle.Csv]),
    Headers = Table.PromoteHeaders(Source, [PromoteAllScalars=true]),
    Typed = Table.TransformColumnTypes(Headers, {{"Revenue", type logical}, {"Weekend", type logical}, {"VisitorType", type text}, {"Month", type text}, {"ProductRelated", Int64.Type}, {"TrafficType", Int64.Type}}, "en-US"),
    Labels = Table.ReplaceValue(Typed, "_Visitor", "", Replacer.ReplaceText, {"VisitorType"}),
    Renamed = Table.RenameColumns(Labels, {{"VisitorType", "Visitor Type"}, {"Revenue", "Purchased"}, {"ProductRelated", "Product Pages"}, {"TrafficType", "Traffic Type"}})
in
    Renamed
