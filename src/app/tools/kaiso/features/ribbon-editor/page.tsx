import type { Metadata } from "next";
import { KaisoCode, KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoSteps, KaisoVideo } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "リボンエディターでマクロをExcelのリボンに登録",
  description:
    "マクロ付きブック（.xlsm）やアドイン（.xlam）のリボンを画面で編集し、マクロをボタンとして登録する方法を解説します。XMLを手で書く必要はありません。",
};

export default function KaisoRibbonEditorPage() {
  return (
    <KaisoGuidePage
      eyebrow="Ribbon Editor"
      title="リボンエディター"
      lead={
        <p>
          マクロ付きブック（.xlsm）やアドイン（.xlam）に、自分のリボンのタブとボタンを作れます。
          マクロを選んで並べるだけで、ボタンを押すとそのマクロが動くようになります。リボンの XML（customUI）を手で書いたり、別のツールに貼り付けたりする必要はありません。
        </p>
      }
    >
      <KaisoSection title="使い方">
        <KaisoSteps
          steps={[
            <>リボンの「階層化」タブ →「VBA」グループの「リボンエディター」を押します。</>,
            <>上の欄で、編集するブックを選びます。開いているブック・アドインの一覧から選ぶか、「ファイルを選ぶ」で .xlsm / .xlam を選びます。</>,
            <>左に、ボタンにできるマクロの一覧が出ます。中央のリボンのツリーで、タブとグループを作ります。</>,
            <>マクロをツリーへドラッグすると、そのマクロを呼ぶボタンになります。右の設定欄で、表示名・大きさ（大／小）・アイコン・説明を入れます。</>,
            <>上の「見本」に、でき上がりのリボンが Excel に似せて表示されます。見本の部品を押すと、ツリーでその部品を選べます。</>,
            <>「保存」を押すと、ブックのリボンが書き換わります。開き直すと、作ったタブが Excel のリボンに出ます。</>,
          ]}
        />
        <KaisoImage src="/tools/kaiso/images/ribbon-editor.png" alt="リボンエディターの画面" caption="ファイルを読み込んだところ。上がリボンの見本、左がボタンにできるマクロ、真ん中がリボンの並び、右が選んだ部品の設定です（見本のファイル）。" />
        <KaisoVideo src="/tools/kaiso/videos/ribbon-editor.mp4" poster="/tools/kaiso/images/ribbon-editor-added.png" caption="グループを選んで、マクロを選び、「ボタンとして追加 →」を押すと、見本のリボンにすぐ出ます。" />
      </KaisoSection>

      <KaisoSection title="ボタンにできるマクロ">
        <p>
          標準モジュールにある、Public（何も書かない場合も含む）で引数の無い Sub が一覧に出ます。
          同じ名前のマクロが複数のモジュールにあるときは「モジュール名.マクロ名」で出ます。
        </p>
        <p>
          一覧は、モジュールごとの階層とまとめた一覧を切り替えられ、コードの順・名前順・日付の新しい順に並べ替えられます。
        </p>
        <KaisoImage src="/tools/kaiso/images/ribbon-editor-added.png" alt="ボタンを足した後のリボンエディター" caption="「PDFで保存」を足したところ。右の欄で文字・大きさ・アイコンを変えられます。保存するまでファイルは変わりません。" />
      </KaisoSection>

      <KaisoSection title="保存のときに起きること">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            保存の前に、元のファイルの写しを同じフォルダに「〇〇_リボン編集前_日時」の名前で残します。うまくいかなかったときは、この写しに戻せます。
          </li>
          <li>
            ブックが開いているときは、確認してからいったん閉じます（変更があれば「保存して閉じる／保存せず閉じる／やめる」を選べます）。書き込んだ後、開き直すかを聞きます。
          </li>
          <li>
            ボタンは、共通の呼び出し役 <code>RibbonOnAction</code> を通してマクロを呼びます。ブックにこの呼び出し役が無いときは、標準モジュール <code>mRibbonOnAction</code> を足してよいか聞いてから書き足します。
          </li>
          <li>
            このエディターで編集できない部品（メニュー、組み込みのタブなど）は、消さずにそのまま残します。
          </li>
        </ul>
        <KaisoCode>{`' 書き足される呼び出し役 (ボタンの id にマクロ名が入る)
Public Sub RibbonOnAction(control As IRibbonControl)
    Application.Run control.Id
End Sub`}</KaisoCode>
      </KaisoSection>

      <KaisoSection title="閉じているファイルを選んだとき">
        <p>
          マクロの一覧を読むために、ファイルを裏で読み取り専用で開きます。このときイベントとマクロは止めるので、Workbook_Open などは動きません。読み終わったら保存せずに閉じます。
        </p>
      </KaisoSection>

      <KaisoSection title="アイコンを選ぶ">
        <ul className="list-disc space-y-2 pl-5">
          <li>「アイコンを選ぶ」で、Office の組み込みアイコン（imageMso）約 9,400 個から選べます。名前の一部で検索でき、複数の語でも絞り込めます。</li>
          <li>よく使うアイコンは「お気に入り」に入れておけます。「最近使った」にも残ります。</li>
          <li>「AI にアイコンを聞く」では、マクロのコードからアイコン選びの質問文を作り、ChatGPT・Claude・Gemini で開けます。答えを貼ると、実際にあるアイコンだけを絵つきで並べます。</li>
        </ul>
      </KaisoSection>

      <KaisoSection id="custom-image" title="好きな画像をアイコンにする">
        <p>
          組み込みのアイコンのほかに、会社のマークや手描きの絵など、手元の画像をボタンのアイコンにできます。
        </p>
        <KaisoSteps
          steps={[
            <>ツリーか見本でボタンを選びます。</>,
            <>右の設定欄のアイコンのところにある「🖼 画像から…」を押し、画像ファイルを選びます。PNG・JPEG・GIF・BMP・ICO の画像を選べます。</>,
            <>見本のボタンとツリーに、選んだ絵が出ます。設定欄には「画像「〇〇」を使っています」と出ます。</>,
            <>「保存」を押すと、画像がブックの中に入ります。</>,
          ]}
        />
        <KaisoImage
          src="/tools/kaiso/images/ribbon-editor-custom-image.png"
          alt="画像をアイコンにしたボタンを選んだリボンエディター"
          caption="「PDFで保存」のボタンに、手元の画像（hanko.png）をアイコンにしたところ（見本のファイル）。"
        />
        <ul className="list-disc space-y-2 pl-5">
          <li>選んだ画像は PNG に直して使います。大きい画像は 64×64 に収め、縦長・横長の画像は透明の余白を足して正方形にします。</li>
          <li>
            画像はブックの中（<code>customUI/images/</code>）に入るので、ブックをほかのパソコンに渡しても、同じアイコンが出ます。
          </li>
          <li>
            組み込みのアイコンに戻すときは「選ぶ…」でアイコンを選びます（画像は外れます）。「なし」を押すと、画像も組み込みのアイコンも外れます。
          </li>
          <li>どのボタンにも使われなくなった画像は、保存のときにブックから消します。</li>
          <li>もともと画像のアイコンが入っているブックを読み込んだときは、その絵がそのまま見本とツリーに出ます。</li>
        </ul>
      </KaisoSection>

      <KaisoSection title="コードを見る・実行するを切り替えるボタン">
        <p>
          「＋コード表示切替」で、切り替えボタンをリボンに足せます。このボタンを押している間は、リボンのボタンを押してもマクロを動かさず、VBE でそのマクロのコードを開きます。
          どのボタンがどのマクロにつながっているかを確かめるときに便利です。
        </p>
      </KaisoSection>

      <KaisoSection title="VBAから開く">
        <KaisoCode>{`Application.COMAddIns("IkiKaiso").Object.ShowRibbonEditor ThisWorkbook.Path & "\\ツール.xlsm"`}</KaisoCode>
        <KaisoNote title="必要な設定">
          マクロを読むには、Excel の［トラスト センター］で「VBA プロジェクト オブジェクト モデルへのアクセスを信頼する」をオンにしておく必要があります（階層化フォーム本体と同じ設定です）。
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
