import type { Metadata } from "next";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoSteps } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "コマンド呼び出し（Ctrl+Shift+P で機能を呼ぶ）",
  description:
    "Ctrl+Shift+P で入力欄を出し、短い言葉を打って階層化フォームの機能や Excel のリボンのボタンを呼ぶ機能の使い方です。呼び出しのキーの変え方、リボンから選んで言葉を登録する手順も説明します。",
};

const words = [
  { word: "kaiso", alias: "form・かいそう", text: "階層化フォームを開く" },
  { word: "ribbon", alias: "りぼん", text: "リボンエディターを開く" },
  { word: "name", alias: "namae・なまえ", text: "名前定義の一覧" },
  { word: "flow", alias: "trace・すうしき", text: "数式の流れ（もう一度で閉じる）" },
  { word: "map", alias: "minimap・ちず", text: "シートの地図（もう一度で閉じる）" },
  { word: "col", alias: "column・れつ", text: "列の番号（もう一度で消える）" },
  { word: "event", alias: "ev・いべんと", text: "イベントのオン・オフを切り替える" },
  { word: "img", alias: "image・がぞう", text: "範囲を画像で保存" },
  { word: "imgset", alias: "画像の設定", text: "範囲を画像で保存の設定" },
  { word: "list", alias: "ls・いちらん", text: "候補の一覧を出す・隠す（Ctrl+L でも）" },
  { word: "add", alias: "reg・とうろく", text: "リボンから選んで言葉を登録する" },
  { word: "key", alias: "hotkey・キー", text: "呼び出しのキーを変える" },
];

export default function KaisoCommandLauncherPage() {
  return (
    <KaisoGuidePage
      eyebrow="Command Launcher"
      title="コマンド呼び出し"
      lead={
        <p>
          Excel の画面で Ctrl+Shift+P を押すと、小さな入力欄が出ます。短い言葉を打って Enter を押すと、その機能が動きます。
          リボンのタブを切り替えてボタンを探さなくても、キーボードだけで階層化フォームの機能や、よく使う Excel のボタンを呼べます。
        </p>
      }
    >
      <KaisoSection title="使い方">
        <KaisoImage src="/tools/kaiso/images/command-launcher-use.png" alt="リボンの「コマンド呼び出し」か Ctrl+Shift+P で、画面の左下に入力欄が出る。言葉を打って実行し、［▼ 一覧］で登録済みの言葉を見る" caption="リボンのボタンか Ctrl+Shift+P で入力欄を出し、言葉を打って実行します。［▼ 一覧］（Ctrl+L）で登録済みの言葉を確かめられます。" />
        <KaisoSteps
          steps={[
            <>Ctrl+Shift+P を押します（リボンの「階層化フォーム」タブ →「VBA」グループの「コマンド呼び出し」でも出ます）。入力欄はステータスバーのすぐ上に出て、まわりが一瞬黄色く光ります。</>,
            <>言葉を打つと、合う候補に絞られます。候補があれば一覧が自動で出ます。</>,
            <>Enter で実行します。Tab で候補の言葉を補い（続けて押すと次の候補）、↑↓ で選び、Esc で閉じます。</>,
          ]}
        />
        <p>英字の言葉のほか、ローマ字や日本語（例：なまえ、名前定義）でも呼べます。</p>
      </KaisoSection>

      <KaisoSection title="言葉の一覧">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="border border-gray-200 px-3 py-2">言葉</th>
                <th className="border border-gray-200 px-3 py-2">ほかの呼び方</th>
                <th className="border border-gray-200 px-3 py-2">すること</th>
              </tr>
            </thead>
            <tbody>
              {words.map((w) => (
                <tr key={w.word}>
                  <td className="border border-gray-200 px-3 py-2 font-mono">{w.word}</td>
                  <td className="border border-gray-200 px-3 py-2">{w.alias}</td>
                  <td className="border border-gray-200 px-3 py-2">{w.text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          自分で登録した言葉も同じように呼べます。一覧の行の右の［編集］で言葉と説明を直せます（［場所を表示］で、リボンのその部品を赤い枠で示します）。［消去］か Shift+Delete で消せます。
        </p>
      </KaisoSection>

      <KaisoSection id="register" title="リボンから選んで言葉を登録する">
        <KaisoImage src="/tools/kaiso/images/command-launcher-register.png" alt="［▼］→「リボンから選んで言葉を登録」→ リボンの太字ボタンを選ぶ → 言葉 bold を登録 → 一覧に出る" caption="例：ホームタブの「太字」を言葉 bold で登録すると、次からは Ctrl+Shift+P →「bold」の 2 ステップで呼べます。" />
        <KaisoSteps
          steps={[
            <>リボンの「コマンド呼び出し」の［▼］→「リボンから選んで言葉を登録…」を押します（入力欄の［＋ 登録］か、言葉 add でも）。下に案内の帯が出ます。</>,
            <>登録したいリボンのボタンにカーソルを当てると、青い枠と名前が出ます。そのままクリックします。タブの切り替えは、ふつうにクリックすればできます。</>,
            <>出てくる小さな画面で、言葉（例：toprow）と説明を決めて［登録］を押します。</>,
            <>入力欄でその言葉を打って Enter を押すと、そのボタンが動きます。</>,
          ]}
        />
        <ul className="list-disc space-y-2 pl-5">
          <li>▼ の付いたボタン（例：表示 → ウィンドウ枠の固定）は、クリックするとメニューが開くので、その中の項目をクリックします。</li>
          <li>Excel の標準のボタンも、ほかのアドインやマクロ付きブックが足したタブのボタンも選べます。</li>
          <li>やめるときは、Esc か右クリック、または帯の［やめる］を押します。</li>
        </ul>
        <KaisoNote title="名前が変わるボタン">
          「ウィンドウ枠の固定」と「ウィンドウ枠固定の解除」のように名前が入れ替わる項目は、メニューの中の位置で押すので、1 つの言葉で固定と解除を切り替えられます。
        </KaisoNote>
      </KaisoSection>

      <KaisoSection id="hotkey" title="呼び出しのキーを変える">
        <KaisoImage src="/tools/kaiso/images/command-launcher-hotkey.png" alt="［▼］→「呼び出しのキーを変える」で、新しいキーを決める画面が開く" caption="［▼］→「呼び出しのキーを変える…」で、呼び出しのキーを決める画面が開きます。" />
        <KaisoSteps
          steps={[
            <>リボンの「コマンド呼び出し」の［▼］→「呼び出しのキーを変える…」を押します（入力欄の右の［⌨］か、言葉 key でも）。</>,
            <>「新しいキー」の欄で、使いたいキーを押します（例：F1、Shift+F2、Ctrl+Alt+Space）。</>,
            <>［保存］を押すと、すぐにそのキーで入力欄が出ます。［元に戻す（Ctrl+Shift+P）］で戻せます。</>,
          ]}
        />
        <ul className="list-disc space-y-2 pl-5">
          <li>文字を打つキーだけ（A・1 など。Shift 付きも）や、Esc・Enter・Tab は使えません。セルに入力できなくなるためです。</li>
          <li>Excel が使っているキー（F1＝ヘルプ、F2＝セルの編集など）を選ぶと、一言知らせます。保存はでき、そのキーは入力欄を出すキーになります。</li>
        </ul>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
