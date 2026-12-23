import type { Metadata } from "next";
import Link from "next/link";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoVideo } from "@/components/KaisoToolNav";

const downloadUrl = "https://yujifukami.github.io/IKI-Kaiso-VSTO/";

export const metadata: Metadata = {
  title: "階層化フォーム v3.1.0.63 更新内容",
  description:
    "階層化フォーム v3.1.0.63 の更新内容です。同じブックの新しいウィンドウを、ウィンドウ枠の固定や改ページプレビューなどの見た目のまま開ける「ウィンドウの道具」を追加しました。並べて表示・画面へ送る・1 つに戻すこともできます。",
};

export default function KaisoReleaseV31063Page() {
  return (
    <KaisoGuidePage
      eyebrow="Release Notes"
      title="階層化フォーム v3.1.0.63 更新内容"
      lead={
        <>
          <p>
            v3.1.0.63 では、リボンに新しいグループ「ウィンドウ」を作り、同じブックを 2 つ以上のウィンドウで見るための「ウィンドウの道具」を追加しました。
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
            >
              配布ページを開く
            </a>
          </div>
        </>
      }
    >
      <KaisoSection title="新しい機能：ウィンドウの道具" edition="/tools/kaiso/features/window-tools">
        <Link href="/tools/kaiso/features/window-tools" className="block rounded-lg border border-gray-200 bg-white p-4 hover:border-blue-300 hover:bg-blue-50">
          <p className="mb-1 font-bold text-blue-700">ウィンドウの道具</p>
          <p className="text-sm leading-6 text-gray-700">
            Excel の標準の「新しいウィンドウを開く」では、ウィンドウ枠の固定や改ページプレビューが引き継がれません。ウィンドウの道具では、全部のシートの見た目のまま新しいウィンドウを開けます。
          </p>
        </Link>
        <KaisoVideo src="/tools/kaiso/videos/windowtools-demo.mp4" poster="/tools/kaiso/images/windowtools-movie-poster.png" caption="改ページプレビューのまま新しいウィンドウを開き、並べ方を選び、最後に 1 つへ戻しています。" />
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>新しいウィンドウ</strong>：固定・分割・倍率・スクロールの位置・選んでいるセル・改ページプレビューなどを、全部のシートで引き継ぎます。</li>
          <li><strong>並べて表示</strong>：ウィンドウの数に合わせた並べ方の候補を絵で出し、押すとすぐ並びます。図の中でドラッグして置き場所を入れ替えられます。</li>
          <li><strong>画面へ送る</strong>：画面（モニター）の配置図に丸数字をドラッグすると、そのウィンドウがその画面で全画面になります。</li>
          <li><strong>1 つ減らす・1 つにする</strong>：増やしたウィンドウを閉じます。1 つにするときは ① の見た目がそのまま残ります。</li>
        </ul>
        <KaisoImage src="/tools/kaiso/images/windowtools-arrange.png" alt="並べて表示のタブ。3 つのウィンドウの並べ方の候補が絵で並んでいる" caption="並べて表示（見本のブック名です）。" />
        <p>
          リボンの「階層化」タブ →「ウィンドウ」の［ウィンドウ］で開きます。コマンド呼び出し（Ctrl+Shift+P）で nw・tile・send・one と打っても使えます。
        </p>
      </KaisoSection>

      <KaisoSection title="更新のしかた" edition="/tools/kaiso/install">
        <p>
          Excel を起動すると自動で新しい版を確かめます。すぐ更新したいときは、リボンの「階層化」タブの「更新確認」を押してください。更新の後は Excel を開き直します。
        </p>
        <KaisoNote title="以前の更新情報">
          <Link href="/tools/kaiso/releases/v3-1-0-62" className="text-blue-700 hover:underline">v3.1.0.62 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-61" className="text-blue-700 hover:underline">v3.1.0.61 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-60" className="text-blue-700 hover:underline">v3.1.0.60 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-59" className="text-blue-700 hover:underline">v3.1.0.59 更新内容</Link>
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
