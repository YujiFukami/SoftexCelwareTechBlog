import type { Metadata } from "next";
import Link from "next/link";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoVideo } from "@/components/KaisoToolNav";

const downloadUrl = "https://yujifukami.github.io/IKI-Kaiso-VSTO/";

export const metadata: Metadata = {
  title: "階層化フォーム v3.1.0.61 更新内容",
  description:
    "階層化フォーム v3.1.0.61 の更新内容です。欲しい機能や直してほしい所を、名前を出さずに Excel から作った人へ送れる「ご意見・ご要望」を追加しました。画像も 5 枚まで付けられます。",
};

export default function KaisoReleaseV31061Page() {
  return (
    <KaisoGuidePage
      eyebrow="Release Notes"
      title="階層化フォーム v3.1.0.61 更新内容"
      lead={
        <>
          <p>
            v3.1.0.61 では、「こんな機能が欲しい」「ここを直してほしい」を Excel の中から作った人へ送れる「ご意見・ご要望」を追加しました。名前は聞かず、画面の写真も 5 枚まで付けられます。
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
      <KaisoSection title="新しい機能：ご意見・ご要望" edition="/tools/kaiso/features/feedback">
        <Link href="/tools/kaiso/features/feedback" className="block rounded-lg border border-gray-200 bg-white p-4 hover:border-blue-300 hover:bg-blue-50">
          <p className="mb-1 font-bold text-blue-700">ご意見・ご要望</p>
          <p className="text-sm leading-6 text-gray-700">
            種類を選んで内容を書き、画像を 5 枚まで付けて（Ctrl+V・選ぶ・ドラッグ）送ります。送る前に、送る中身を全部確かめられます。名前・ブックの中身・ファイルの場所は送りません。
          </p>
        </Link>
        <KaisoImage src="/tools/kaiso/images/feedback-write.png" alt="ご意見・ご要望の画面" caption="書く画面。種類・内容・画像・連絡先（なくてよい）（見本のデータ）。" />
        <KaisoVideo src="/tools/kaiso/videos/feedback-sending.mp4" poster="/tools/kaiso/images/feedback-movie-poster.png" caption="送っている間は紙飛行機が飛びます。Excel は固まりません。" />
        <p>
          リボンの「階層化」タブ →「ヘルプ」→［ご意見・ご要望］で出ます。コマンド呼び出し（Ctrl+Shift+P）で feedback（または iken）と打っても出ます。
          送る物と送らない物は、<Link href="/tools/kaiso/features/feedback#privacy" className="text-blue-700 hover:underline">使い方のページ</Link>にまとめています。
        </p>
      </KaisoSection>

      <KaisoSection title="更新のしかた" edition="/tools/kaiso/install">
        <p>
          Excel を起動すると自動で新しい版を確かめます。すぐ更新したいときは、リボンの「階層化」タブの「更新確認」を押してください。更新の後は Excel を開き直します。
        </p>
        <KaisoNote title="以前の更新情報">
          <Link href="/tools/kaiso/releases/v3-1-0-60" className="text-blue-700 hover:underline">v3.1.0.60 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-59" className="text-blue-700 hover:underline">v3.1.0.59 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-58" className="text-blue-700 hover:underline">v3.1.0.58 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-54" className="text-blue-700 hover:underline">v3.1.0.54 更新内容</Link>
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
