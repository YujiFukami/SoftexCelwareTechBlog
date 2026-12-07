import type { Metadata } from "next";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoSteps, KaisoVideo } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "セルの色（決めた色でセルを塗る）",
  description:
    "選んだセルを、登録した色（入力・計算式・外部参照など）でワンクリックで塗る機能の使い方です。直前の塗りを戻す方法、色の登録・変更、コマンド呼び出しからの使い方も説明します。",
};

const defaults = [
  { name: "入力", color: "#FFF2CC", rgb: "255, 242, 204", word: "in", text: "手で値を入れるセル" },
  { name: "計算式", color: "#E2EFDA", rgb: "226, 239, 218", word: "calc", text: "数式で計算しているセル" },
  { name: "外部参照", color: "#DDEBF7", rgb: "221, 235, 247", word: "ref", text: "ほかのシートから参照されているセル" },
];

export default function KaisoCellColorPage() {
  return (
    <KaisoGuidePage
      eyebrow="Cell Color"
      title="セルの色"
      lead={
        <p>
          「入力は薄い黄色、計算式は薄い緑」のように、色の使い分けを決めているとき、選んだセルをボタン 1 つでその色に塗れます。
          色は自由に登録・変更でき、リボンのボタンの四角も登録した色で表示されます。
        </p>
      }
    >
      <KaisoSection title="使い方">
        <KaisoVideo src="/tools/kaiso/videos/cell-color.mp4" poster="/tools/kaiso/images/cell-color-movie-poster.png" caption="数量のセルを選んで［入力］を押すと黄色に塗られ、［戻す］で元に戻ります（見本のデータ）。" />
        <KaisoImage src="/tools/kaiso/images/cell-color-ribbon.png" alt="リボンの「階層化」タブの「セルの色」グループ。色のボタン（入力・計算式・外部参照）、戻す、設定" caption="「階層化」タブの「セルの色」グループ。色のボタンの四角は、登録した色で表示されます。" />
        <KaisoSteps
          steps={[
            <>塗りたいセルを選びます（離れた範囲もまとめて選べます）。</>,
            <>リボンの「階層化」タブ →「セルの色」グループで、色のボタンを押します。カーソルを当てると、何に使う色かの説明が出ます。</>,
            <>間違えたときは［戻す］を押すと、塗る前の色に戻ります。</>,
          ]}
        />
      </KaisoSection>

      <KaisoSection title="最初に入っている色">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="border border-gray-200 px-3 py-2">名前</th>
                <th className="border border-gray-200 px-3 py-2">色</th>
                <th className="border border-gray-200 px-3 py-2">言葉</th>
                <th className="border border-gray-200 px-3 py-2">使うところ</th>
              </tr>
            </thead>
            <tbody>
              {defaults.map((d) => (
                <tr key={d.word}>
                  <td className="border border-gray-200 px-3 py-2 font-bold">{d.name}</td>
                  <td className="border border-gray-200 px-3 py-2">
                    <span className="mr-2 inline-block h-4 w-6 rounded border border-gray-300 align-middle" style={{ backgroundColor: d.color }} />
                    RGB({d.rgb})
                  </td>
                  <td className="border border-gray-200 px-3 py-2 font-mono">{d.word}</td>
                  <td className="border border-gray-200 px-3 py-2">{d.text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <KaisoImage src="/tools/kaiso/images/cell-color-result.png" alt="見積の表で、数量を黄、単価を青、金額と合計を緑に塗り分けた所" caption="塗り分けの例：数量＝入力（黄）、単価＝外部参照（青）、金額・小計・合計＝計算式（緑）。" />
        <p>色のボタンは 6 個までリボンに並びます。7 個目からは［ほかの色］の中に入ります。</p>
      </KaisoSection>

      <KaisoSection id="undo" title="直前の塗りを戻す">
        <p>
          アドインがセルを塗ると、Excel の「元に戻す」（Ctrl+Z）では戻せません。代わりに［戻す］を使ってください。続けて 10 回まで戻せます。
        </p>
        <KaisoNote title="大きい範囲を塗るとき">
          色がばらばらの大きい範囲を塗るときは、戻すための記録に時間がかかるため、塗る前に「戻せません」と確かめる画面が出ます。
        </KaisoNote>
      </KaisoSection>

      <KaisoSection id="settings" title="色を登録・変更する">
        <KaisoImage src="/tools/kaiso/images/cell-color-settings.png" alt="セルの色の設定の画面。左に登録した色の一覧、右に名前・言葉・色。色を選ぶメニューを開いた所" caption="［設定］の画面。左で色を足す・消す・並べ替え、右で名前・言葉・色を決めます。" />
        <KaisoSteps
          steps={[
            <>「セルの色」グループの［設定］を押します。</>,
            <>表で、色を足す・消す・並べ替えます。名前・言葉・説明も直せます。</>,
            <>色は［■▼］から選びます。今のブックのテーマの色・標準の色・「その他の色…」・スポイト（画面の色を取る）から選べます。R・G・B の数や #FFF2CC のような書き方でも入れられます。</>,
            <>［保存］を押すと、すぐにリボンのボタンと四角の色が変わります。</>,
          ]}
        />
      </KaisoSection>

      <KaisoSection title="コマンド呼び出しから使う">
        <p>
          <a href="/tools/kaiso/features/command-launcher" className="text-blue-700 hover:underline">コマンド呼び出し</a>（Ctrl+Shift+P）で、色の言葉（in・calc・ref など）を打つとその色で塗れます。back で戻す、color で設定の画面を開きます。
        </p>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
