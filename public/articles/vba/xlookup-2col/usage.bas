Public Sub Sample_XLookUp_2Col()

    Dim ws As Worksheet
    Dim Data As Variant
    Dim Result As Variant

    '架空のマスタ表を、新しいシートに作る
    Set ws = Worksheets.Add
    ws.Range("A1:D1").Value = Array("地域", "商品コード", "商品名", "単価")
    ws.Range("A2:D2").Value = Array("東京", "A001", "ボールペン", 120)
    ws.Range("A3:D3").Value = Array("東京", "A002", "ノート", 180)
    ws.Range("A4:D4").Value = Array("大阪", "A001", "ボールペン", 125)

    '見出しを除いたデータ部分（A2:D4）を二次元配列に読み込む
    Data = ws.Range("A2:D4").Value

    '1列目が"大阪"、2列目が"A001"の行から、4列目（単価）を取り出す
    Result = F_XLookUp_2Col(Data, 4, "大阪", 1, "A001", 2)

    If IsEmpty(Result) Then
        MsgBox "見つかりませんでした"
    Else
        MsgBox "単価：" & Result
    End If

End Sub
