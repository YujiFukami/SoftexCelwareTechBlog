' === Module: ModArray ===

Public Function GetNumFromArray1D(ByRef Value As Variant, _
                                ByRef Array1D As Variant) _
                                              As Long
'ValueがArray1Dの何番目の要素に当たるかを取得す
'20250106
'20250419 Array1DがEmptyの場合に0を返す
'20261219 数値と、同じ数字の文字列も一致とみなす

'引数
'Value  ・・・探索する値
'Array1D・・・一次元配列
    
    If IsEmpty(Array1D) = True Then Exit Function

    Dim I      As Long
    Dim N      As Long: N = UBound(Array1D, 1)
    Dim Output As Long
    For I = 1 To N
        If Value = Array1D(I) Then
            Output = I
            Exit For
        ElseIf CStr(Value) = CStr(Array1D(I)) Then
            '入力規則に「1,2,3」と直接書いたリストは文字列の配列になるため、
            '数値の入ったセルとも一致するように、文字列にして比べる
            Output = I
            Exit For
        End If
    Next
    
    GetNumFromArray1D = Output

End Function

