import type { Metadata } from "next";
import Link from "next/link";
import { KaisoGuidePage, KaisoNote, KaisoSection } from "@/components/KaisoToolNav";
import { FeatureEditionBadges } from "@/components/KaisoEditionBadges";

const downloadUrl = "https://yujifukami.github.io/IKI-Kaiso-VSTO/";

export const metadata: Metadata = {
  title: "階層化フォーム v3.1.0.58 更新内容",
  description:
    "階層化フォーム v3.1.0.58 の更新内容です。リボンを専用タブに移し、コマンド欄・リボンエディター・名前定義の一覧・数式の流れ・シートの地図などの機能を追加しました。",
};

const newFeatures = [
  { label: "コマンド欄", href: "/tools/kaiso/features/command", text: "find・grep・callers などのコマンドを打って VBA を調べる。VBA のイミディエイトからも呼べる" },
  { label: "リボンエディター", href: "/tools/kaiso/features/ribbon-editor", text: ".xlsm / .xlam のリボンを画面で編集し、マクロをボタンとして登録する" },
  { label: "名前定義の一覧", href: "/tools/kaiso/features/name-list", text: "シートの名前定義を一覧にし、範囲を色の枠で示す。作成・削除・範囲の変更・元に戻す" },
  { label: "数式の流れ", href: "/tools/kaiso/features/formula-flow", text: "選んだセルの参照元・参照先を、番号・矢印・動く点線で重ねて見せる" },
  { label: "シートの地図", href: "/tools/kaiso/features/sheet-map", text: "シート全体を縮めた地図を右端に出し、クリックでその場所へ動く" },
  { label: "列の番号", href: "/tools/kaiso/features/tools#column-numbers", text: "列の見出しの下に列の番号（A=1…）を出す" },
  { label: "イベントのオン・オフ", href: "/tools/kaiso/features/tools#events", text: "EnableEvents を切り替え、今の状態を色で出す" },
  { label: "範囲を画像で保存", href: "/tools/kaiso/features/tools#range-image", text: "選んだ範囲を PNG で保存する" },
];

export default function KaisoReleaseV31058Page() {
  return (
    <KaisoGuidePage
      eyebrow="Release Notes"
      title="階層化フォーム v3.1.0.58 更新内容"
      lead={
        <>
          <p>
            v3.1.0.58 では、リボンを専用のタブ「階層化フォーム」に移し、VBA の開発や Excel の作業に役立つ機能を「ツール」グループにまとめて追加しました。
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
      <KaisoSection title="リボンが専用タブになりました" edition="#shared">
        <p>
          これまで「開発」タブの中にあった階層化フォームのボタンは、専用のタブ「階層化フォーム」に移りました。
          タブの中は、今までのボタン（フォームを開く・更新確認・使い方・配布ページ）が入った「階層化フォーム」グループと、新しい機能の「ツール」グループに分かれています。
        </p>
      </KaisoSection>

      <KaisoSection title="新しい機能">
        <div className="grid gap-3 md:grid-cols-2">
          {newFeatures.map((f) => (
            <Link key={f.href} href={f.href} className="rounded-lg border border-gray-200 bg-white p-4 hover:border-blue-300 hover:bg-blue-50">
              <p className="mb-1 flex flex-wrap items-center gap-2 font-bold text-blue-700">{f.label}<FeatureEditionBadges href={f.href} /></p>
              <p className="text-sm leading-6 text-gray-700">{f.text}</p>
            </Link>
          ))}
        </div>
      </KaisoSection>

      <KaisoSection title="直したこと" edition="#shared">
        <ul className="list-disc space-y-2 pl-5">
          <li>階層化フォームを開いた後に Excel を閉じると、異常終了の扱いになり、次に起動したとき「前回起動に失敗しました」と出ることがある不具合を直しました。</li>
          <li>モジュール構成図と関係図の並べ方を見直し、矢印が重なりにくく、全体が見やすくなりました。ウィンドウに合わせて全体を表示し、Ctrl＋ホイールで拡大・縮小できます。</li>
          <li>フォームを開くボタンとフォームのアイコンを「階」の文字にしました。</li>
        </ul>
      </KaisoSection>

      <KaisoSection title="更新のしかた" edition="/tools/kaiso/install">
        <p>
          Excel を起動すると自動で新しい版を確かめます。すぐ更新したいときは、リボンの「階層化フォーム」タブの「更新確認」を押してください。更新の後は Excel を開き直します。
        </p>
        <KaisoNote title="以前の更新情報">
          <Link href="/tools/kaiso/releases/v3-1-0-54" className="text-blue-700 hover:underline">v3.1.0.54 更新内容</Link>
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
