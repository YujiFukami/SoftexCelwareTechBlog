import type { Metadata } from "next";
import Link from "next/link";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection } from "@/components/KaisoToolNav";
import { FeatureEditionBadges } from "@/components/KaisoEditionBadges";

const downloadUrl = "https://yujifukami.github.io/IKI-Kaiso-VSTO/";

const newFeatures = [
  {
    href: "/tools/kaiso/features/button-macros",
    title: "ボタンのマクロ",
    text: "ブックの図形・フォームのボタンに登録したマクロを一覧にします。マクロが無い・見つからないボタンは赤い字で出ます。ボタンへ移る・VBE でマクロを開くこともできます。",
  },
  {
    href: "/tools/kaiso/features/cell-locks",
    title: "ロックしたセル",
    text: "シートを保護しても入力できるセル（ロックなし）を色で重ねて見せます。選んだ範囲のロックや「数式を隠す」を付け外しでき、［戻す］で戻せます。",
  },
  {
    href: "/tools/kaiso/features/hidden-ranges",
    title: "隠した行・列",
    text: "手で隠した行・列の境目の見出しに青い三角を出します。押すと隠れた所を表示し、オレンジの三角でまた隠せます。",
  },
  {
    href: "/tools/kaiso/features/sheet-links",
    title: "シートのつながり",
    text: "どのシートの数式がどのシートを使っているかを、箱と矢印で見せます。矢印を押すとその数式のセルが並び、セルへ移れます。箱はタブの色で塗ります。",
  },
];

export const metadata: Metadata = {
  title: "階層化フォーム v3.1.0.64 更新内容",
  description:
    "階層化フォーム v3.1.0.64 の更新内容です。ボタンのマクロ・ロックしたセル・隠した行・列・シートのつながりの 4 つの機能を追加し、リボンの絵を新しくしました。拡大率の違う画面での重ね表示のずれ、関係図の矢印の強調、ウィンドウの道具なども直しました。",
};

export default function KaisoReleaseV31064Page() {
  return (
    <KaisoGuidePage
      eyebrow="Release Notes"
      title="階層化フォーム v3.1.0.64 更新内容"
      lead={
        <>
          <p>
            v3.1.0.64 では、シートやボタンを確かめるための 4 つの機能を追加し、リボンのボタンの絵を新しくしました。
            Windows の表示の拡大率が画面ごとに違うときのずれなど、いくつかの点も直しています。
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
      <KaisoSection title="新しい機能">
        <div className="grid gap-3 md:grid-cols-2">
          {newFeatures.map((f) => (
            <Link key={f.href} href={f.href} className="block rounded-lg border border-gray-200 bg-white p-4 hover:border-blue-300 hover:bg-blue-50">
              <p className="mb-1 flex flex-wrap items-center gap-2 font-bold text-blue-700">{f.title}<FeatureEditionBadges href={f.href} /></p>
              <p className="text-sm leading-6 text-gray-700">{f.text}</p>
            </Link>
          ))}
        </div>
        <KaisoImage
          src="/tools/kaiso/images/sheetlinks-highlight.png"
          alt="シートのつながりの窓。集計の箱を選び、出入りの矢印が光っている"
          caption="シートのつながり（見本のブック）。"
        />
      </KaisoSection>

      <KaisoSection id="ribbon" title="リボンの絵を新しくしました" edition="#shared">
        <p>
          リボンのボタンの絵を、グループごとの色でそろえて描き直しました。
          ［数式の流れ］［シートの地図］［列の番号］［ロックしたセル］［隠した行・列］［使い方モード］は、<strong>オンの間ボタンが押された形</strong>になり、
          絵の後ろが黄色く、右下にチェックが付きます。×・Esc・ブックの切り替えで閉じたときも、ボタンの形はすぐ戻ります。
        </p>
        <p>
          ［イベント］は、オフの間は灰色の稲妻に<strong>赤い斜線</strong>、オンの間は色の付いた稲妻にチェックです。
        </p>
        <KaisoImage
          src="/tools/kaiso/images/release64-ribbon-off.png"
          alt="新しいリボン。どのボタンもオフの形"
          caption="ふだんの形。"
        />
        <KaisoImage
          src="/tools/kaiso/images/release64-ribbon-on.png"
          alt="新しいリボン。列の番号と隠した行・列がオン、イベントがオフ"
          caption="［列の番号］と［隠した行・列］がオン、［イベント］がオフのとき。"
        />
      </KaisoSection>

      <KaisoSection id="dpi" title="拡大率の違う画面でのずれを直しました" edition="#shared">
        <p>
          Windows の表示の拡大率が、いちばん目の画面と違う画面（例：125%）に Excel を置いたとき、
          ［ボタンのマクロ］の光らせる枠や［列の番号］などの重ね表示がずれていたのを直しました。
          画面ごとの拡大率と、Excel が行の高さを画面のピクセルに丸める仕方に合わせて位置を出します。
          ボタンの枠は、ボタンの図形そのものの大きさで囲みます。
        </p>
        <KaisoImage
          src="/tools/kaiso/images/release64-dpi.png"
          alt="拡大率 125% の画面で、ボタンの枠と列の番号が正しい位置に出ている"
          caption="拡大率 125% の画面に置いた Excel。枠も番号もずれずに出ます。"
        />
      </KaisoSection>

      <KaisoSection id="fixes" title="そのほかの更新" edition="#shared">
        <ul className="list-disc space-y-3 pl-5">
          <li>
            <strong>関係図の矢印の強調</strong>：モジュールやプロシージャを押すと、そこへ入る矢印を赤、出る矢印を青の動く点線で光らせ、関係ない矢印を薄くします。
            もう一度押す・何もない所を押す・Esc で元に戻ります。詳細版では、同じ列のカードどうしの矢印をカードの外側へ回すようにしました。
            （<Link href="/tools/kaiso/features/module-graph#highlight" className="text-blue-700 hover:underline">モジュール関係図</Link>）
          </li>
          <li>
            <strong>シートの関数も外部参照に</strong>：外部参照モードで、シートの数式が使っているユーザー定義関数も探します（ご意見箱でのご要望による）。
            （<Link href="/tools/kaiso/features/external-ref#sheet-functions" className="text-blue-700 hover:underline">外部参照</Link>）
          </li>
          <li>
            <strong>画像の設定の画面</strong>：［範囲を画像で保存］の設定の画面で、拡大率によって「余白」の欄が隠れていたのを直しました（ご意見箱でのご指摘による）。
            （<Link href="/tools/kaiso/features/tools#range-image" className="text-blue-700 hover:underline">便利な道具</Link>）
          </li>
          <li>
            <strong>ウィンドウの道具の直し</strong>：［＋ 新しいウィンドウ］を、押したウィンドウから開くようにしました。
            シートを切り替えたとき一覧のシート名が古いままだったのと、「1 つにする」がうまくいかないことがあったのを直しました。
            （<Link href="/tools/kaiso/features/window-tools" className="text-blue-700 hover:underline">ウィンドウの道具</Link>）
          </li>
        </ul>
      </KaisoSection>

      <KaisoSection title="更新のしかた" edition="/tools/kaiso/install">
        <p>
          Excel を起動すると自動で新しい版を確かめます。すぐ更新したいときは、リボンの「階層化」タブの「更新確認」を押してください。更新の後は Excel を開き直します。
        </p>
        <KaisoNote title="以前の更新情報">
          <Link href="/tools/kaiso/releases/v3-1-0-63" className="text-blue-700 hover:underline">v3.1.0.63 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-62" className="text-blue-700 hover:underline">v3.1.0.62 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-61" className="text-blue-700 hover:underline">v3.1.0.61 更新内容</Link>
          {" ・ "}
          <Link href="/tools/kaiso/releases/v3-1-0-60" className="text-blue-700 hover:underline">v3.1.0.60 更新内容</Link>
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
