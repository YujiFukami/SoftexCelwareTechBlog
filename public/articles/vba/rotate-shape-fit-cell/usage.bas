Public Sub Sample_RotateShapeFitCell()

    Dim ws As Worksheet
    Dim TargetShape As Shape

    Set ws = ActiveSheet

    '試し用に、横長の右向き矢印を作る（幅150pt×高さ40pt）
    Set TargetShape = ws.Shapes.AddShape(msoShapeRightArrow, 200, 250, 150, 40)
    TargetShape.Name = "SampleArrow"

    '縦に長いセル範囲B2:B12に合わせて、90度回転させる
    Set TargetShape = RotateShapeFitCell(TargetShape, ws.Range("B2:B12"))

End Sub
