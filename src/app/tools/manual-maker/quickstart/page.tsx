import type { Metadata } from "next";
import { MmPager } from "../MmNav";

// 原稿：マニュアルメーカーの解説ページの下書き (quickstart.html) から写した物
export const metadata: Metadata = {
  title: "クイックスタート - マニュアルメーカー",
  description: "撮った画面を貼り、説明を付けて、PDF にするまでの流れです。",
};

export default function ManualMakerQuickstartPage() {
  return (
    <>
      <h1>クイックスタート</h1>
      <p className="mm-lead">撮った画面を貼り、説明を付けて、PDF にするまでの流れです。</p>
      <h2 id="flow">全体の流れ</h2>
<ol><li><a href="#s1">図シートを足す</a></li>
<li><a href="#s2">スクショを貼る</a></li>
<li><a href="#s3">見てほしい所を赤い枠で囲む</a></li>
<li><a href="#s4">説明と番号を付ける</a></li>
<li><a href="#s5">目次に登録する</a></li>
<li><a href="#s6">PDF にする</a></li>
</ol>
<figure><video src="/tools/manual-maker/images/quickstart.mp4" controls muted playsInline preload="none" poster="/tools/manual-maker/images/quickstart_poster.png" width={1424} height={876}></video><figcaption>動画（33秒・音なし）：図シートを足してから PDF ができるまで</figcaption></figure>
<div className="note"><p>Excel の中で練習することもできます。リボンの［はじめての方へ］を押すと、新しいブックに3ページの見本ができ、8つの案内が順に出ます。今開いているブックは変わりません。</p>
</div>
<figure><img src="/tools/manual-maker/images/tour.png" width={952} height={670} loading="lazy" alt="はじめての方への案内で、赤い四角を付ける練習をしている画面" decoding="async" /><figcaption>［はじめての方へ］の案内</figcaption></figure>
<h2 id="s1">1. 図シートを足す</h2>
<ol><li>手順書にするブックを開き、一度保存する</li>
<li>［スクショ］の［図シートを追加］を押す</li>
</ol>
<figure><img src="/tools/manual-maker/images/q1.png" width={952} height={670} loading="lazy" alt="図シートを追加した画面" decoding="async" /></figure>
<p>マス目の線が無い、画像を並べるためのシートができます。</p>
<div className="warn"><p>スクショを貼る前に、ブックの保存が要ります。画像のフォルダを、ブックの隣に作るためです。</p>
</div>
<h2 id="s2">2. スクショを貼る</h2>
<ol><li>手順書にのせたい画面を撮る（例：<kbd>Win+Shift+S</kbd> で範囲を選ぶ）</li>
<li>図シートで、画像の左上にするセルを選ぶ</li>
<li>［スクショを貼る］を押す</li>
</ol>
<figure><img src="/tools/manual-maker/images/q2.png" width={952} height={670} loading="lazy" alt="スクショを貼った画面" decoding="async" /></figure>
<p>いつもの貼り付け（<kbd>Ctrl+V</kbd>）でもかまいません。その画像はブックの中に入るので、あとで<a href="/tools/manual-maker/screenshot#extern">［外に保存］</a>を押すと、まとめて外に出してブックを軽くできます。</p>
<h2 id="s3">3. 見てほしい所を赤い枠で囲む</h2>
<ol><li>囲みたい所のセルを選ぶ</li>
<li>［赤い図形］の［赤い四角］を押す</li>
</ol>
<figure><img src="/tools/manual-maker/images/q3a.png" width={952} height={670} loading="lazy" alt="囲みたい所のセルを選んで、赤い四角を押す画面" decoding="async" /></figure>
<figure><img src="/tools/manual-maker/images/q3b.png" width={952} height={670} loading="lazy" alt="赤い枠が付いた画面" decoding="async" /></figure>
<p>付いた枠は、ふつうの図形と同じように、動かしたり大きさを変えたりできます。</p>
<h2 id="s4">4. 説明と番号を付ける</h2>
<ol><li>Excel の［挿入］→［図形］で吹き出しを描き、説明を書く</li>
<li>吹き出しを選び、［丸番号］を押す（<kbd>Ctrl+2</kbd>）</li>
<li>出てきた窓の番号を確かめて［決定］を押す</li>
</ol>
<figure><img src="/tools/manual-maker/images/q4.png" width={952} height={670} loading="lazy" alt="吹き出しに丸番号を付けた画面" decoding="async" /></figure>
<p>窓には、次の番号が初めから入っています。</p>
<h2 id="s5">5. 目次に登録する</h2>
<ol><li>貼った画像を選ぶ</li>
<li>［目次］の［登録／解除］を押す（<kbd>Ctrl+M</kbd>）</li>
</ol>
<figure><img src="/tools/manual-maker/images/q5a.png" width={952} height={670} loading="lazy" alt="画像を選んで登録／解除を押す画面" decoding="async" /></figure>
<figure><img src="/tools/manual-maker/images/q5b.png" width={952} height={670} loading="lazy" alt="目印とページの区切り線が出た画面" decoding="async" /></figure>
<p>登録した画像から新しいページになります。青い点線がページの区切りです。2ページ目からも、2〜5 を繰り返します。</p>
<h2 id="s6">6. PDF にする</h2>
<ol><li>ブックを保存する</li>
<li>［渡す］の［PDFに出力］を押す</li>
</ol>
<figure><a href="/tools/manual-maker/images/e_pdf.png" title="押すと大きく見られます"><img src="/tools/manual-maker/images/e_pdf.png" width={1460} height={391} loading="lazy" alt="できあがった三ページの PDF" decoding="async" /></a><figcaption>目次に3枚登録した見本の PDF。画像を押すと、大きく見られます</figcaption></figure>
<p>ブックと同じフォルダに PDF ができ、そのまま開きます。目印と区切り線は PDF に出ません。</p>
<h2 id="next">次に読むページ</h2>
<ul><li><a href="/tools/manual-maker/screenshot">スクショを貼る</a>：画像の置き場所と、ブックを移すときの注意</li>
<li><a href="/tools/manual-maker/shapes">赤枠・吹き出し・図形</a>：ほかの説明の付け方</li>
<li><a href="/tools/manual-maker/toc">目次・区切り線・地図</a>：ページが増えたときの移動のしかた</li>
</ul>
      <MmPager current="quickstart" />
    </>
  );
}
