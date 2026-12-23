import type { Metadata } from "next";
import Link from "next/link";
import { KaisoGuidePage, KaisoNote, KaisoSection } from "@/components/KaisoToolNav";
import { FeatureEditionBadges } from "@/components/KaisoEditionBadges";

const downloadUrl = "https://yujifukami.github.io/IKI-Kaiso-VSTO/";

export const metadata: Metadata = {
  title: "階層化フォーム v3.1.0.59 更新内容",
  description:
    "階層化フォーム v3.1.0.59 の更新内容です。リボンを目的別の 4 つのグループに並べ替え、コマンド呼び出し（Ctrl+Shift+P）・使い方モード・更新の知らせを追加し、範囲を画像で保存を使いやすくしました。",
};

const newFeatures = [
  { label: "コマンド呼び出し", href: "/tools/kaiso/features/command-launcher", text: "Ctrl+Shift+P で入力欄を出し、短い言葉で機能やリボンのボタンを呼ぶ。呼び出しのキーは変えられる" },
  { label: "範囲を画像で保存", href: "/tools/kaiso/features/tools#range-image", text: "保存の前に画像と名前を確かめる。名前に 1、2、3… の番号。PNG のほか JPEG なども選べる。余白の設定" },
];

export default function KaisoReleaseV31059Page() {
  return (
    <KaisoGuidePage
      eyebrow="Release Notes"
      title="階層化フォーム v3.1.0.59 更新内容"
      lead={
        <>
          <p>
            v3.1.0.59 では、増えてきたリボンのボタンを目的別に並べ替え、キーボードで機能を呼べる「コマンド呼び出し」と、ボタンの使い方をすぐ開ける「使い方モード」を追加しました。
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
      <KaisoSection title="リボンを目的別に並べ替えました" edition="#shared">
        <p>「階層化フォーム」タブの中を、次の 4 つのグループに分けました。</p>
        <ul className="list-disc space-y-2 pl-5">
          <li><strong>VBA</strong>：フォームを開く・リボンエディター・コマンド呼び出し</li>
          <li><strong>シートを見る</strong>：数式の流れ・シートの地図・名前定義の一覧・列の番号</li>
          <li><strong>便利な道具</strong>：イベントのオン・オフ・範囲を画像で保存</li>
          <li><strong>ヘルプ</strong>：使い方・使い方モード・更新確認（配布ページは「更新確認」の［▼］の中）</li>
        </ul>
      </KaisoSection>

      <KaisoSection title="新しい機能・よくなった機能">
        <div className="grid gap-3 md:grid-cols-2">
          {newFeatures.map((f) => (
            <Link key={f.href} href={f.href} className="rounded-lg border border-gray-200 bg-white p-4 hover:border-blue-300 hover:bg-blue-50">
              <p className="mb-1 flex flex-wrap items-center gap-2 font-bold text-blue-700">{f.label}<FeatureEditionBadges href={f.href} /></p>
              <p className="text-sm leading-6 text-gray-700">{f.text}</p>
            </Link>
          ))}
        </div>
      </KaisoSection>

      <KaisoSection id="help-mode" title="使い方モード" edition="/tools/kaiso/releases/v3-1-0-59#help-mode">
        <p>
          「ヘルプ」グループの「使い方モード」を押してから、このタブのほかのボタンを押すと、機能を動かす代わりに、その機能の使い方のページ（このサイト）を開きます。
          ページを開くと、使い方モードは自動で元に戻ります。
        </p>
      </KaisoSection>

      <KaisoSection title="更新の知らせ" edition="/tools/kaiso/editions#update-notice">
        <p>
          新しい版に更新した後、最初に Excel を起動したとき、画面の右下に小さな窓で、増えた機能と使い方のページを知らせます。
        </p>
      </KaisoSection>

      <KaisoSection title="更新のしかた" edition="/tools/kaiso/install">
        <p>
          Excel を起動すると自動で新しい版を確かめます。すぐ更新したいときは、リボンの「階層化フォーム」タブの「更新確認」を押してください。更新の後は Excel を開き直します。
        </p>
        <KaisoNote title="以前の更新情報">
          <Link href="/tools/kaiso/releases/v3-1-0-58" className="text-blue-700 hover:underline">v3.1.0.58 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-54" className="text-blue-700 hover:underline">v3.1.0.54 更新内容</Link>
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
