import type { Metadata } from "next";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoSteps } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "ボタンのマクロ（ボタンに登録したマクロの一覧）",
  description:
    "階層化フォームの「ボタンのマクロ」の使い方です。ブックの図形・フォームのボタンに登録したマクロを一覧にし、マクロが無い・見つからないボタンを赤い字で知らせます。ボタンの場所へ移ったり、VBE でマクロを開いたりできます。",
};

export default function KaisoButtonMacrosPage() {
  return (
    <KaisoGuidePage
      eyebrow="Button macros"
      title="ボタンのマクロ"
      lead={
        <p>
          シートに置いたボタンを押しても「マクロが見つかりません」と出る。どのボタンがどのマクロを呼んでいるのか分からない。
          そんなときに［ボタンのマクロ］を使うと、ブックの中の<strong>図形・フォームのボタンと、登録したマクロを 1 つの一覧</strong>で見られます。
          直す必要があるボタンは<strong>赤い字</strong>で出ます。
        </p>
      }
    >
      <KaisoSection title="出し方">
        <ul className="list-disc space-y-2 pl-5">
          <li>リボンの「階層化」タブ →「VBA」→［ボタンのマクロ］</li>
          <li>
            <a href="/tools/kaiso/features/command-launcher" className="text-blue-700 hover:underline">コマンド呼び出し</a>で btn と打つ
          </li>
        </ul>
        <KaisoImage
          src="/tools/kaiso/images/buttonmacros-sheet.png"
          alt="リボンの［ボタンのマクロ］と、一覧で選んだ「印刷する」ボタンに赤い枠と名前が出ているシート"
          caption="一覧で行を選ぶと、そのボタンの所に赤い枠とボタンの名前が出ます（見本のブックです）。"
        />
      </KaisoSection>

      <KaisoSection id="list" title="一覧の見方">
        <KaisoImage
          src="/tools/kaiso/images/buttonmacros-list.png"
          alt="ボタンのマクロの一覧。シート・名前・種類・マクロ・場所・状態の列。3 行が赤い字"
          caption="上に、ボタンの数と、マクロが無い・見つからないボタンの数が出ます。"
        />
        <p>列は、シート・名前・種類・マクロ・場所・状態です。状態には次のものがあります。</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>正常</strong>：登録したマクロが見つかりました。</li>
          <li><strong>マクロが見つからない</strong>：登録した名前のマクロがありません（名前を変えた、消した など）。赤い字です。</li>
          <li><strong>マクロの登録なし</strong>：ボタンにマクロが登録されていません。赤い字です。</li>
          <li><strong>別のブック（開いていない）</strong>：別のブックのマクロを呼んでいて、そのブックが開いていません。赤い字です。</li>
          <li><strong>コードを読めない</strong>：VBA のコードを読めないため、確かめられませんでした。</li>
          <li><strong>非表示</strong>・<strong>シートが非表示</strong>：ボタンやシートが隠れています。灰色の字です。</li>
        </ul>
        <p>検索の欄に文字を入れると、名前やマクロで絞り込めます。［今のシートだけ］で、開いているシートのボタンだけにできます。</p>
      </KaisoSection>

      <KaisoSection id="use" title="ボタンへ移る・コードを見る">
        <KaisoSteps
          steps={[
            <>一覧の行を選びます。そのボタンの所に赤い枠と名前が出ます（Esc で消えます）。</>,
            <>ダブルクリックか Enter、または［ボタンへ移動］で、ボタンのあるシートへ移ってボタンを選びます。</>,
            <>［コードを見る］か Ctrl+Enter で、VBE が開き、そのマクロの所へ移ります。ActiveX のボタンは、そのボタンのイベントのコードへ移ります。</>,
          ]}
        />
      </KaisoSection>

      <KaisoSection id="detail" title="こんなときは">
        <ul className="list-disc space-y-2 pl-5">
          <li>一覧を出すだけで、ブックには何も書き込みません。</li>
          <li>
            Excel の設定で「VBA プロジェクト オブジェクト モデルへのアクセスを信頼する」がオフのときは、マクロがあるかどうかを確かめずに一覧だけを出します。
          </li>
          <li>グループにまとめた図形の中のボタンも出ます（名前の後ろに「（グループ名 の中）」と付きます）。</li>
        </ul>
        <KaisoNote title="ボタンの枠がずれるとき">
          v3.1.0.64 で、Windows の表示の拡大率が画面ごとに違うときも、枠がボタンにぴったり重なるように直しました。
          詳しくは<a href="/tools/kaiso/releases/v3-1-0-64#dpi" className="text-blue-700 hover:underline">更新内容</a>をご覧ください。
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
