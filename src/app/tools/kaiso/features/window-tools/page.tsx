import type { Metadata } from "next";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoSteps, KaisoVideo } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "ウィンドウの道具（新しいウィンドウ・並べて表示・画面へ送る）",
  description:
    "階層化フォームの「ウィンドウ」の使い方です。同じブックの新しいウィンドウを、ウィンドウ枠の固定や改ページプレビューなどの見た目を引き継いで開き、並べ方を絵で選んで並べ、別の画面へドラッグで送り、最後に 1 つへ戻します。",
};

export default function KaisoWindowToolsPage() {
  return (
    <KaisoGuidePage
      eyebrow="Window tools"
      title="ウィンドウの道具"
      lead={
        <p>
          同じブックを 2 つ以上のウィンドウで見るときの道具です。Excel の標準の「新しいウィンドウを開く」では、ウィンドウ枠の固定や改ページプレビューが新しいウィンドウに引き継がれず、
          元のウィンドウを先に閉じると、その見た目のまま保存されてしまうことがあります。
          「ウィンドウの道具」では、新しいウィンドウを<strong>今の見た目のまま</strong>開き、並べ方を絵で選んで並べ、別の画面へドラッグで送り、最後に 1 つへ戻せます。
        </p>
      }
    >
      <KaisoSection id="movie" title="動きの見本">
        <KaisoVideo
          src="/tools/kaiso/videos/windowtools-demo.mp4"
          poster="/tools/kaiso/images/windowtools-movie-poster.png"
          caption="改ページプレビューのブックで新しいウィンドウを開くと、改ページプレビューのまま開きます。並べ方を選び、図の中で入れ替え、最後に 1 つへ戻しています（23 秒・音なし）。"
        />
      </KaisoSection>

      <KaisoSection title="出し方">
        <KaisoImage
          src="/tools/kaiso/images/windowtools-ribbon.png"
          alt="リボンの「階層化」タブの「ウィンドウ」グループにある［ウィンドウ］ボタン"
          caption="「階層化」タブの「VBA」のすぐ右に、［ウィンドウ］ボタンがあります。"
        />
        <ul className="list-disc space-y-2 pl-5">
          <li>リボンの「階層化」タブ →「ウィンドウ」→［ウィンドウ］。押すと、ウィンドウの道具の画面が出ます。</li>
          <li>
            <a href="/tools/kaiso/features/command-launcher" className="text-blue-700 hover:underline">コマンド呼び出し</a>で
            nw（新しいウィンドウ）・tile（並べて表示）・send（画面へ送る）・one（1 つにする）と打つ
          </li>
          <li>画面はいつも手前に出ます。閉じるのは ×・Esc・並べて表示の［これで決定］です。</li>
        </ul>
      </KaisoSection>

      <KaisoSection id="buttons" title="新しいウィンドウ・1 つ減らす・1 つにする">
        <p>画面のいちばん上の 3 つのボタンは、押すだけで動きます。</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>［＋ 新しいウィンドウ］</strong>：今のブックの新しいウィンドウを開きます。Excel の標準と違い、
            <strong>全部のシートの見た目を引き継ぎます</strong>（ウィンドウ枠の固定・分割・倍率・スクロールの位置・選んでいるセル・枠線・見出し・数式の表示・ゼロの表示・改ページプレビューなど）。
            非表示のシートは写しません。
          </li>
          <li>
            <strong>［－ 1 つ減らす］</strong>：今のブックのウィンドウを 1 つ閉じます。閉じるのは番号のいちばん大きいウィンドウ（題名の「- 3」など）です。
          </li>
          <li>
            <strong>［1 つにする］</strong>：今のブックのウィンドウを ①（題名の「- 1」）だけにします。① の見た目（固定・倍率など）はそのまま残ります。
          </li>
        </ul>
        <KaisoNote title="丸数字">
          ①②③… は、Excel のウィンドウの題名の番号です（「ブック名 - 1」が ①）。ウィンドウごとに色が決まっていて、並べて表示と画面へ送るで同じ色です。
          開いている<strong>全部のブック</strong>のウィンドウが対象で、一覧には「ブック名 ／ シート名」が出ます。
        </KaisoNote>
        <p className="text-sm text-gray-600">新しいウィンドウを作ると、ブックは「変更あり」になります（Excel の標準と同じです）。</p>
      </KaisoSection>

      <KaisoSection id="arrange" title="並べて表示">
        <KaisoImage
          src="/tools/kaiso/images/windowtools-arrange.png"
          alt="並べて表示のタブ。3 つのウィンドウの並べ方の候補が 6 つ、絵で並んでいる"
          caption="ウィンドウが 3 つのときの候補（見本のブック名です）。"
        />
        <KaisoSteps
          steps={[
            <>「並べて表示」のタブで、並べ方の絵を押します。<strong>押すとすぐ</strong>その形に並びます。ほかの形も続けて試せます。</>,
            <>置き場所を変えたいときは、下の大きな図の四角を、ほかの四角へドラッグします。</>,
            <>決まったら［これで決定］で閉じます。</>,
          ]}
        />
        <KaisoImage
          src="/tools/kaiso/images/windowtools-swap.png"
          alt="大きな図で ① の四角を ③ の場所へドラッグしているところ"
          caption="重ねた先の四角が先に動いて、入れ替えた後の姿が見えます。図の外で離すか Esc で取りやめます。"
        />
        <ul className="list-disc space-y-2 pl-5">
          <li>並べる場所は、今使っているウィンドウがある画面（モニター）の中です。</li>
          <li>候補は、ウィンドウの数に合わせて出ます（3 つなら、横に 3 つ・縦に 3 つ・左 1＋右に上下 2 など）。</li>
        </ul>
      </KaisoSection>

      <KaisoSection id="send" title="画面へ送る">
        <KaisoImage
          src="/tools/kaiso/images/windowtools-send.png"
          alt="画面へ送るのタブ。3 つの画面の配置図の上に、ウィンドウの丸数字が乗っている"
          caption="つないでいる画面の配置図です（見本は 3 画面）。"
        />
        <KaisoSteps
          steps={[
            <>「画面へ送る」のタブを開きます。丸数字は、今そのウィンドウがある画面の上に出ています。</>,
            <>丸数字を、送りたい画面の上へドラッグします（下の一覧の丸数字からもドラッグできます）。</>,
            <>そのウィンドウが、その画面で全画面になります。</>,
          ]}
        />
        <ul className="list-disc space-y-2 pl-5">
          <li>すでにウィンドウがある画面へ送ると、その画面の中で左右に分けます（3 つ以上なら、並べて表示の最初の形）。</li>
          <li>少し動かすまでは送りません。送らないときは、丸数字が元へ戻ります。</li>
        </ul>
      </KaisoSection>

      <KaisoSection id="ribbon" title="②以降のウィンドウのリボンをたたむ">
        <p>
          画面の下の「②以降のウィンドウはリボンを非表示（タブだけ出す）」に入れると、② 以降のウィンドウのリボンをたたみ、シートを広く見られます。
          ① はそのままです。入れたままにすると、新しいウィンドウを開いたときも ② 以降ならたたみます。外すと、この設定でたたんだリボンを開きます。
        </p>
        <p className="text-sm text-gray-600">
          この設定は覚えておき、次に Excel を起動しても同じです。数式バーは Excel 全体で 1 つの設定なので、ウィンドウごとには変えられません。
        </p>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
