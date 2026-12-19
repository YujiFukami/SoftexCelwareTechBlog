' === Module: ModClipboard ===

Public Sub ClipText(ByVal Text As String)
'文字列(Text)をクリップボードに格納
'https://www.softex-celware.com/post/cliptext
'20251007 テキストのみの処理に変更
'20261219 空文字("")を渡したときもクリップボードを空にするように修正

'引数
'Text・・・クリップボードに格納するテキスト

    '空文字の場合、TextBoxのCopyでは何もコピーされず、前の内容が残ってしまう
    'そのため、DataObjectで空の文字列を格納して、クリップボードを空にする
    If Text = "" Then
        With CreateObject("new:{1C3B4210-F441-11CE-B9EA-00AA006B1A69}") 'DataObject
            .SetText ""
            .PutInClipboard
        End With
        Exit Sub
    End If

    'クリップボードに格納
    With CreateObject("Forms.TextBox.1")
        .MultiLine = True
        .Text = Text
        .SelStart = 0
        .SelLength = .TextLength
        .Copy
    End With

End Sub
