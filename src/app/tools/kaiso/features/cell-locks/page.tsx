import type { Metadata } from "next";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoSteps } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "ロックしたセル（保護しても入力できるセルを色で見る）",
  description:
    "階層化フォームの「ロックしたセル」の使い方です。シートを保護しても入力できるセル（ロックなし）や、数式を隠すセルを、シートの上に色で重ねて見せます。選んだ範囲のロックや数式を隠すを付け外しでき、［戻す］で戻せます。",
};

export default function KaisoCellLocksPage() {
  return (
    <KaisoGuidePage
      eyebrow="Cell locks"
      title="ロックしたセル"
      lead={
        <p>
          シートを保護する前に「入力してほしいセルだけロックを外したか」を確かめたいとき、Excel ではセルを 1 つずつ［セルの書式設定］で見るしかありません。
          ［ロックしたセル］を押すと、<strong>保護しても入力できるセル（ロックなし）</strong>がシートの上に色で出ます。
          「数式を隠す」を付けたセルには紫の斜線が付きます。
        </p>
      }
    >
      <KaisoSection title="出し方">
        <ul className="list-disc space-y-2 pl-5">
          <li>リボンの「階層化」タブ →「シートを見る」→［ロックしたセル］</li>
          <li>
            <a href="/tools/kaiso/features/command-launcher" className="text-blue-700 hover:underline">コマンド呼び出し</a>で lock と打つ
          </li>
        </ul>
        <p>小さな窓が開き、窓を開いている間、シートに色が出ます。ボタンは押された形（黄色とチェック）になります。もう一度押すか、窓を閉じると消えます。</p>
        <KaisoImage
          src="/tools/kaiso/images/celllocks-sheet.png"
          alt="ロックなしのセルが緑、数式を隠すセルに紫の斜線が付いたシート"
          caption="緑がロックなし（保護しても入力できる所）。紫の斜線は「数式を隠す」を付けたセルです（見本のデータ）。"
        />
      </KaisoSection>

      <KaisoSection id="window" title="小さな窓でできること">
        <KaisoImage
          src="/tools/kaiso/images/celllocks-window.png"
          alt="ロックしたセルの窓。色を塗る所の選び方と、ロックする・ロックを外す・戻す・数式を隠す・数式を見せるのボタン"
          caption="上に、シートが保護されているかどうかが出ます。下に、色が付いているセルの数が出ます。"
        />
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>色を塗る所</strong>：「ロックなしのセル」（緑）か「ロックありのセル」（オレンジ）を選びます。</li>
          <li>「数式を隠す」のセルに紫の斜線を付けるかどうかを選べます。</li>
        </ul>
        <KaisoImage
          src="/tools/kaiso/images/celllocks-locked.png"
          alt="ロックありのセルがオレンジで塗られたシート"
          caption="「ロックありのセル」を選んだところ。ロックを外したセルだけが白く残ります。"
        />
        <KaisoSteps
          steps={[
            <>シートでセルの範囲を選びます。窓の「選んだ範囲」に出ます。</>,
            <>［ロックする］［ロックを外す］［数式を隠す］［数式を見せる］のどれかを押します。色がすぐ変わります。</>,
            <>まちがえたときは［戻す］を押します。20 回まで戻せます。</>,
          ]}
        />
        <KaisoNote title="ロックは保護したときに効きます">
          ロックや「数式を隠す」は、シートを保護したときに効きます。設定が終わったら、Excel の［校閲］→［シートの保護］で保護してください。
        </KaisoNote>
      </KaisoSection>

      <KaisoSection id="protected" title="保護されたシートでは">
        <KaisoImage
          src="/tools/kaiso/images/celllocks-protected.png"
          alt="保護されたシートでの窓。赤い字の説明と、押せないボタン"
          caption="色で見ることはできますが、ボタンは押せません。"
        />
        <p>
          保護されたシートでは、色は出ますが、ロックを変えるボタンは押せません（「保護されています」と出ます）。
          アドインが保護を外すことはありません。変えたいときは、［校閲］→［シート保護の解除］のあとで使ってください。
        </p>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
