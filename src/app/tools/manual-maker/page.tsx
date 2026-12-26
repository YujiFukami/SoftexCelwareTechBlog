import type { Metadata } from "next";
import { MmPager } from "./MmNav";

// 原稿：マニュアルメーカーの解説ページの下書き (index.html) から写した物
export const metadata: Metadata = {
  title: "マニュアルメーカー：Excel で画面写真つきの手順書を作るアドイン",
  description: "画面を撮って貼り、赤い枠と説明を付けて、PDF にするまでを Excel の中でできます。",
};

export default function ManualMakerIndexPage() {
  return (
    <>
      <h1>マニュアルメーカー：Excel で画面写真つきの手順書を作るアドイン</h1>
      <p className="mm-lead">画面を撮って貼り、赤い枠と説明を付けて、PDF にするまでを Excel の中でできます。</p>
      <a className="dl" href="https://yujifukami.github.io/IKI-ManualMaker/" target="_blank" rel="noopener noreferrer"><b>ダウンロード</b><span>配布ページが開きます（Windows 版の Excel 用）</span></a>
<h2 id="can">できること</h2>
<figure><a href="/tools/manual-maker/images/overview.png" title="押すと大きく見られます"><img src="/tools/manual-maker/images/overview.png" width={1424} height={770} loading="lazy" alt="マニュアルメーカーで手順書を作っている画面" decoding="async" /></a><figcaption>手順書を作っている画面。見本の手順書は架空の内容です。画像を押すと、大きく見られます</figcaption></figure>
<ul><li><b>画面写真を貼る</b>：画像はブックの隣のフォルダに保存し、シートには表示だけします。画像を増やしても、ブックが重くなりにくい作りです。ふつうに貼り付けた画像も、あとからまとめて外に出せます</li>
<li><b>説明を書き足す</b>：赤枠・赤矢印・吹き出し・番号を、ボタンかショートカットキーで付けます</li>
<li><b>目次を付ける</b>：画像を目次に登録すると、順にたどれます。ページの区切りは線と地図で見えます</li>
<li><b>PDF にする</b>：目次の区切りごとに1ページ（A4横）にして、1つの PDF にまとめます</li>
<li><b>困ったことや要望を送る</b>：<a href="/tools/manual-maker/keys#feedback">ご意見・ご要望</a>の窓から、スクショを付けて送れます</li>
</ul>
<h2 id="ribbon">リボンの見取り図</h2>
<figure><a href="/tools/manual-maker/images/ribbon.png" title="押すと大きく見られます"><img src="/tools/manual-maker/images/ribbon.png" width={1682} height={142} loading="lazy" alt="マニュアルメーカーのリボン。九つのグループに番号を付けた図" decoding="async" /></a><figcaption>画像を押すと、大きく見られます</figcaption></figure>
<table><tbody><tr><th>番号</th><th>グループ</th><th>すること</th><th>くわしい説明</th></tr>
<tr><td>①</td><td>スクショ</td><td>画面写真を貼る、ブックの中の画像を外に保存する、画像のフォルダを扱う</td><td><a href="/tools/manual-maker/screenshot">スクショを貼る</a></td></tr>
<tr><td>②</td><td>目次</td><td>目次に登録する、移動する、区切り線と地図を出す</td><td><a href="/tools/manual-maker/toc">目次・区切り線・地図</a></td></tr>
<tr><td>③</td><td>赤い図形</td><td>赤い円・四角・角丸四角・矢印を足す</td><td><a href="/tools/manual-maker/shapes#red">赤い図形を足す</a></td></tr>
<tr><td>④</td><td>書式</td><td>描いた図形を赤枠・赤矢印に、画像を黒枠にする</td><td><a href="/tools/manual-maker/shapes#format">図形の書式をそろえる</a></td></tr>
<tr><td>⑤</td><td>吹き出し・文字</td><td>吹き出しの向き、文字、番号</td><td><a href="/tools/manual-maker/shapes#callout">吹き出しと文字</a></td></tr>
<tr><td>⑥</td><td>選択・移動</td><td>図形をまとめて選ぶ、シートの四隅へ移る</td><td><a href="/tools/manual-maker/shapes#pick">図形を選ぶ・四隅へ移る</a></td></tr>
<tr><td>⑦</td><td>図形パレット</td><td>よく使う図形をキー1つで呼び出す</td><td><a href="/tools/manual-maker/shapes#palette">図形パレット</a></td></tr>
<tr><td>⑧</td><td>渡す</td><td>PDF・画像に出力する</td><td><a href="/tools/manual-maker/export">PDF・画像にして渡す</a></td></tr>
<tr><td>⑨</td><td>設定・使い方</td><td>はじめての方への案内、使い方モード、ご意見、線の太さとキーの設定、キーのオンとオフ、いつも読み込む設定、更新</td><td><a href="#helpmode">使い方モード</a>・<a href="/tools/manual-maker/keys#feedback">ご意見・ご要望</a>・<a href="/tools/manual-maker/keys#config">設定</a>・<a href="/tools/manual-maker/keys#onoff">キーのオンとオフ</a>・<a href="/tools/manual-maker/install#always">常に読み込む</a>・<a href="/tools/manual-maker/install#update">更新</a></td></tr>
</tbody></table>
<div className="note"><p>ボタンにマウスのカーソルを合わせると、説明と、そのボタンのショートカットキーが出ます。Excel の窓の幅が狭いときは、名前が省かれて絵だけになるボタンがあります。</p>
</div>
<h2 id="helpmode">ボタンの使い方をすぐに見る：使い方モード</h2>
<p>ボタンの使い方が分からないときは、使い方モードにしてからそのボタンを押すと、このサイトの該当する説明が開きます。</p>
<ol><li>［設定・使い方］の［使い方モード］を押す（ボタンの色が変わります）</li>
<li>使い方を知りたいボタンを押す（ブラウザーで説明が開き、使い方モードは終わります）</li>
</ol>
<figure><a href="/tools/manual-maker/images/m1.png" title="押すと大きく見られます"><img src="/tools/manual-maker/images/m1.png" width={1424} height={803} loading="lazy" alt="使い方モードにして、赤い円の使い方を見る画面" decoding="async" /></a><figcaption>画像を押すと、大きく見られます</figcaption></figure>
<ul><li>使い方モードの間に押したボタンの機能は動きません。ブックは変わりません</li>
<li>途中でやめるときは、もう一度［使い方モード］を押します</li>
<li>ショートカットキーは、使い方モードの間も、いつもどおり機能が動きます</li>
</ul>
<h2 id="next">次に読むページ</h2>
<div className="cards"><a href="/tools/manual-maker/install"><b>導入・更新・外し方</b>ダウンロードしてから、リボンに出るまで</a><a href="/tools/manual-maker/quickstart"><b>クイックスタート</b>1冊作って PDF にするまでの流れ</a><a href="/tools/manual-maker/screenshot"><b>スクショを貼る</b>画像の置き場所と、画像が出なくなったとき</a><a href="/tools/manual-maker/shapes"><b>赤枠・吹き出し・図形</b>説明を書き足す道具の使い方</a><a href="/tools/manual-maker/toc"><b>目次・区切り線・地図</b>ページの分け方と、移動のしかた</a><a href="/tools/manual-maker/export"><b>PDF・画像にして渡す</b>ほかの人に渡すとき</a><a href="/tools/manual-maker/keys"><b>キーの一覧・設定・困ったとき</b>ショートカットキーを変えたいとき</a></div>
<h2 id="env">動作確認の状況</h2>
<table><tbody><tr><th>項目</th><th>内容</th></tr>
<tr><td>確かめた環境</td><td>Windows 11、64 ビットの Excel（Microsoft 365）、画面の拡大率 100%</td></tr>
<tr><td>まだ確かめていない環境</td><td>32 ビットの Excel、画面の拡大率が 100% でない PC、画面が2枚の PC</td></tr>
<tr><td>使えない環境</td><td>Mac 版の Excel、ブラウザー版の Excel</td></tr>
</tbody></table>
<p>まだ確かめていない環境での動作は保証していません。</p>
<p>ダウンロードは<a href="https://yujifukami.github.io/IKI-ManualMaker/" target="_blank" rel="noopener noreferrer">配布ページ</a>からできます。</p>
      <MmPager current="index" />
    </>
  );
}
