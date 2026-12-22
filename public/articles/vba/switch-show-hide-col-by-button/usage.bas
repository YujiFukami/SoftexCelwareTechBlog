'ボタンごとに1つずつ用意し、それぞれのボタンに「マクロの登録」で割り当てる
'中身はどれも同じ。どの列を切り替えるかは、押されたボタンの位置で決まる
Public Sub 表示切替_明細列()
    Call SwitchShowHideColByButton
End Sub

Public Sub 表示切替_月別列()
    Call SwitchShowHideColByButton
End Sub

Public Sub 表示切替_集計列()
    Call SwitchShowHideColByButton
End Sub
