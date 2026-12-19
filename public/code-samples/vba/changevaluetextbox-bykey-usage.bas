' === UserForm1 のコード ===
' フォームに TextBox を3つ置き、(オブジェクト名) を txtHour / txtMinute / txtSecond にしておきます。

Private Sub UserForm_Initialize()
    '最初に表示する値（架空の時刻 09:30:00）
    Me.txtHour.Text = "09"
    Me.txtMinute.Text = "30"
    Me.txtSecond.Text = "00"
End Sub

Private Sub txtHour_KeyDown(ByVal KeyCode As MSForms.ReturnInteger, ByVal Shift As Integer)
    '時：0～23
    Call ChangeValueTextBox_byKey(KeyCode, Me.txtHour, 0, 23)
End Sub

Private Sub txtMinute_KeyDown(ByVal KeyCode As MSForms.ReturnInteger, ByVal Shift As Integer)
    '分：0～59
    Call ChangeValueTextBox_byKey(KeyCode, Me.txtMinute, 0, 59)
End Sub

Private Sub txtSecond_KeyDown(ByVal KeyCode As MSForms.ReturnInteger, ByVal Shift As Integer)
    '秒：0～59
    Call ChangeValueTextBox_byKey(KeyCode, Me.txtSecond, 0, 59)
End Sub
