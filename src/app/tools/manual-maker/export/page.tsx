import type { Metadata } from "next";
import { MmPager } from "../MmNav";

// 原稿：マニュアルメーカーの解説ページの下書き (export.html) から写した物
export const metadata: Metadata = {
  title: "PDF・画像にして渡す - マニュアルメーカー",
  description: "できた手順書を、ほかの人に渡すときの出し方です。",
};

export default function ManualMakerExportPage() {
  return (
    <>
      <h1>PDF・画像にして渡す</h1>
      <p className="mm-lead">できた手順書を、ほかの人に渡すときの出し方です。</p>
      <div className="toc"><ul><li><a href="#which">どれを渡すか</a></li>
<li><a href="#pdf">PDF に出力する</a></li>
<li><a href="#cells">セル範囲を画像に出力する</a></li>
<li><a href="#shape">図形を画像に出力する</a></li>
</ul>
</div>
<h2 id="which">どれを渡すか</h2>
<table><tbody><tr><th>渡し方</th><th>向いているとき</th></tr>
<tr><td>PDF</td><td>手順書をまとめて渡す</td></tr>
<tr><td>セル範囲の画像</td><td>1ページだけ、または一部をメールやチャットに貼る</td></tr>
<tr><td>図形の画像</td><td>説明を付けた画面を1枚だけ使う</td></tr>
</tbody></table>
<div className="warn"><p>ブックだけを渡すと、相手の PC では、外に保存した画像が出ません。画像はブックの隣のフォルダにあるためです。</p>
</div>
<figure><img src="/tools/manual-maker/images/e1.png" width={792} height={280} loading="lazy" alt="渡すのグループの、PDFに出力・セル範囲・図形のボタン" decoding="async" /></figure>
<h2 id="pdf">PDF に出力する</h2>
<ol><li>ページの先頭の画像を、<a href="/tools/manual-maker/toc#register">目次に登録</a>しておく</li>
<li>ブックを保存する</li>
<li>［PDFに出力］を押す</li>
</ol>
<figure><a href="/tools/manual-maker/images/e_pdf.png" title="押すと大きく見られます"><img src="/tools/manual-maker/images/e_pdf.png" width={1460} height={391} loading="lazy" alt="目次の区切りごとに一ページになった PDF" decoding="async" /></a><figcaption>画像を押すと、大きく見られます</figcaption></figure>
<ul><li>目次の区切りごとに1ページ、A4 横で、1つの PDF になります</li>
<li>PDF は、ブックと同じフォルダに「ブック名_シート名_日時.pdf」の名前でできます</li>
<li>2つのページにまたがる図形は、図形の真ん中がある側のページに入ります</li>
<li>シートが保護されているときは出力できません。保護を外してから押してください</li>
</ul>
<h2 id="cells">セル範囲を画像に出力する</h2>
<ol><li>画像にするセルを選ぶ（ページ全体なら <a href="/tools/manual-maker/toc#range">［範囲］</a>で選ぶ）</li>
<li>［セル範囲］を押す（<kbd>Ctrl+P</kbd>）</li>
<li>名前を確かめて［保存］を押す</li>
</ol>
<figure><img src="/tools/manual-maker/images/e_name.png" width={396} height={187} loading="lazy" alt="画像の名前を入れる窓" decoding="async" /><figcaption>保存先の表示は例です</figcaption></figure>
<ul><li>上に載っている図形ごと、JPG の画像になります</li>
<li>ブックと同じフォルダにできます。できた画像の場所はコピーされるので、メールの添付の窓などに貼れます</li>
<li>同じ名前の画像があるときは、上書きするかを聞きます</li>
<li>縦に長すぎる範囲（目安は約 1,300 行）は出力できません。分けて選んでください</li>
</ul>
<div className="note"><p>図形のあるシートでは、<kbd>Ctrl+P</kbd> がこの機能になります。印刷するときは［ファイル］→［印刷］から開いてください。図形の無いシートでは、いつもの印刷が開きます。</p>
</div>
<h2 id="shape">図形を画像に出力する</h2>
<ol><li>画像にする図形を選ぶ（2つ以上でもよい）</li>
<li>［図形］を押す（<kbd>Ctrl+Shift+P</kbd>）</li>
<li>名前を確かめて［保存］を押す</li>
</ol>
<p>2つ以上選ぶと、1枚の画像にまとまります。画面写真と説明をまとめて選ぶときは、<a href="/tools/manual-maker/shapes#pick">［セルの図形］</a>が使えます。</p>
      <MmPager current="export" />
    </>
  );
}
