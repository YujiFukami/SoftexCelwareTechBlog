import type { Metadata } from "next";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoSteps, KaisoVideo } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "ご意見・ご要望（Excel から作った人へ送る）",
  description:
    "階層化フォームの「ご意見・ご要望」の使い方です。欲しい機能や直してほしい所を、名前を出さずに Excel から送れます。画像も 5 枚まで付けられます。送る物と送らない物も説明します。",
};

const td = "border border-gray-200 px-3 py-2 align-top";

export default function KaisoFeedbackPage() {
  return (
    <KaisoGuidePage
      eyebrow="Feedback"
      title="ご意見・ご要望"
      lead={
        <p>
          「こんな機能が欲しい」「ここを直してほしい」「Excel のこういう所に困っている」を、Excel の中から作った人へ送れます。
          名前は聞きません。画面の写真も 5 枚まで付けられます。送る前に、送る中身を全部見て確かめられます。
        </p>
      }
    >
      <KaisoSection title="出し方">
        <KaisoImage src="/tools/kaiso/images/feedback-ribbon.png" alt="リボンの「ヘルプ」グループの［ご意見・ご要望］ボタン" caption="「階層化」タブの「ヘルプ」にある［ご意見・ご要望］。" />
        <ul className="list-disc space-y-2 pl-5">
          <li>リボンの「階層化」タブ →「ヘルプ」→［ご意見・ご要望］</li>
          <li><a href="/tools/kaiso/features/command-launcher" className="text-blue-700 hover:underline">コマンド呼び出し</a>で feedback（または iken）と打つ</li>
        </ul>
      </KaisoSection>

      <KaisoSection id="write" title="書く">
        <KaisoImage src="/tools/kaiso/images/feedback-write.png" alt="ご意見・ご要望の画面。種類・内容・画像・連絡先・応援について・版の情報" caption="種類を選び、内容を書きます。画像は 5 枚まで付けられます（見本のデータ）。" />
        <KaisoSteps
          steps={[
            <>種類を選びます（欲しい機能／こう直してほしい／不具合／Excel そのものの困りごと／その他）。</>,
            <>内容を書きます（2,000 字まで。右下に字数が出ます）。</>,
            <>画面の写真があると伝わりやすくなります。Ctrl+V で貼り付けるか、［画像を選ぶ…］で選ぶか、画面にドラッグして入れます（5 枚まで）。</>,
            <>返事がほしいときだけ、連絡先（メールなど）を書きます。書かなくても送れます。</>,
            <>［送る内容を確かめる］を押します。</>,
          ]}
        />
        <KaisoNote title="画像を付けるときは">
          お客様の情報・個人情報・パスワードが写っていないか、必ず確かめてください。付けた画像は小さな絵で並び、クリックすると大きく見られます。いらない画像は［×］で外せます。
        </KaisoNote>
        <KaisoImage src="/tools/kaiso/images/feedback-viewer.png" alt="付けた画像を大きく見る画面。前・次、拡大・縮小のボタン" caption="小さな絵をクリックすると、大きく見る画面が開きます。ホイールで拡大・縮小、ドラッグで動かす、Esc で閉じる。" />
        <p className="text-sm text-gray-600">
          書きかけで閉じても、次に開いたときに戻ります（画像は付け直してください）。
        </p>
      </KaisoSection>

      <KaisoSection id="send" title="確かめて送る">
        <KaisoImage src="/tools/kaiso/images/feedback-confirm.png" alt="送る内容を確かめる画面。送る中身の全文と、送る画像" caption="実際に送る中身が全部出ます。よければ［送る］を押します。" />
        <KaisoVideo src="/tools/kaiso/videos/feedback-sending.mp4" poster="/tools/kaiso/images/feedback-movie-poster.png" caption="送っている間は、紙飛行機が飛びます。画像があるときは「1/2 枚目」のように進み具合が出ます。" />
        <ul className="list-disc space-y-2 pl-5">
          <li>送れたら「ありがとうございました」と出ます。</li>
          <li>送っている間も Excel は固まりません。［送る］を二度押しても、二重には送りません。</li>
          <li>送れる回数は、1 人 1 分に 1 件・1 日 5 件までです。</li>
        </ul>
      </KaisoSection>

      <KaisoSection id="failed" title="送れなかったとき">
        <KaisoImage src="/tools/kaiso/images/feedback-failed.png" alt="送れませんでした の画面。理由と、書いた内容を写す・戻る・閉じるのボタン" caption="送れなかった理由が出ます。書いた内容は残してあります。" />
        <p>
          インターネットにつながっていないとき、続けて送りすぎたときなどは、理由が出ます。時間をおいて、もう一度送ってください。
          ［書いた内容を写す］で、書いた内容をクリップボードに写すこともできます。
        </p>
      </KaisoSection>

      <KaisoSection id="privacy" title="送る物と送らない物">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <tbody>
              <tr>
                <th className={`${td} w-32 bg-gray-50 text-left`}>送る物</th>
                <td className={td}>
                  種類・内容・画像（付けた人だけ）・連絡先（書いた人だけ）・応援についての答え・版の情報（チェックした人だけ：階層化・Excel・Windows の版）・送り主の番号・目印の文字（全員同じ）
                </td>
              </tr>
              <tr>
                <th className={`${td} bg-gray-50 text-left`}>送らない物</th>
                <td className={td}>ブックの中身・ファイルの場所・ユーザー名・PC 名・メールアドレス（自分で連絡先に書いた物のほか）</td>
              </tr>
              <tr>
                <th className={`${td} bg-gray-50 text-left`}>送り主の番号</th>
                <td className={td}>その PC で初めて送るときに作る乱数です。名前や PC 名は入っていません。送りすぎを防ぐために使います。</td>
              </tr>
              <tr>
                <th className={`${td} bg-gray-50 text-left`}>画像</th>
                <td className={td}>送る前に縮め、撮った日時や場所などの情報は消します。</td>
              </tr>
              <tr>
                <th className={`${td} bg-gray-50 text-left`}>ためる場所</th>
                <td className={td}>作った人の Google スプレッドシートと Google ドライブ。届いたことは作った人にメールで知らせます。</td>
              </tr>
              <tr>
                <th className={`${td} bg-gray-50 text-left`}>ためる期間</th>
                <td className={td}>対応のために保管します。消してほしいときは、連絡先を書いてその旨を送ってください。</td>
              </tr>
              <tr>
                <th className={`${td} bg-gray-50 text-left`}>返事</th>
                <td className={td}>Excel の中には出ません。連絡先を書いた人には、そこへお返事することがあります（すべてにお返事できるとは限りません）。</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-gray-600">
          送り主の番号は %LOCALAPPDATA%\Kaiso\feedback_id.txt、書きかけは %LOCALAPPDATA%\Kaiso\feedback_draft.txt に保存されます（書きかけは送ると消えます）。
        </p>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
