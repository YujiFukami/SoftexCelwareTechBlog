import type { Metadata } from "next";
import { MmPager } from "../MmNav";

// 原稿：マニュアルメーカーの解説ページの下書き (keys.html) から写した物
export const metadata: Metadata = {
  title: "キーの一覧・設定・困ったとき - マニュアルメーカー",
  description: "ショートカットキーの初めの値と変え方、よくある質問です。",
};

export default function ManualMakerKeysPage() {
  return (
    <>
      <h1>キーの一覧・設定・困ったとき</h1>
      <p className="mm-lead">ショートカットキーの初めの値と変え方、よくある質問です。</p>
      <div className="toc"><ul><li><a href="#list">キーの一覧</a></li>
<li><a href="#config">線の太さとキーを変える</a></li>
<li><a href="#faq">困ったとき</a></li>
<li><a href="#hole">おまけ：ブラックホール</a></li>
</ul>
</div>
<h2 id="list">キーの一覧</h2>
<p>初めの値です。どれも<a href="#config">設定</a>で変えられます。「なし」の機能にも付けられます。</p>
<h3>スクショ</h3>
<table><tbody><tr><th>機能</th><th>キー</th><th>同じキーの Excel 標準の動き</th></tr>
<tr><td>図シートを追加</td><td>なし</td><td></td></tr>
<tr><td>スクショを貼る</td><td><kbd>Ctrl+Shift+I</kbd></td><td></td></tr>
<tr><td>フォルダ</td><td>なし</td><td></td></tr>
<tr><td>整理</td><td>なし</td><td></td></tr>
<tr><td>つなぎ直す</td><td>なし</td><td></td></tr>
</tbody></table>
<h3>目次</h3>
<table><tbody><tr><th>機能</th><th>キー</th><th>同じキーの Excel 標準の動き</th></tr>
<tr><td>登録／解除</td><td><kbd>Ctrl+M</kbd></td><td></td></tr>
<tr><td>前へ</td><td><kbd>Ctrl+,（カンマ）</kbd></td><td></td></tr>
<tr><td>次へ</td><td><kbd>Ctrl+.（ピリオド）</kbd></td><td>選択範囲の隅へ移動：使えなくなる</td></tr>
<tr><td>範囲</td><td><kbd>Ctrl+/</kbd></td><td>配列の選択：使えなくなる</td></tr>
<tr><td>目印</td><td>なし</td><td></td></tr>
<tr><td>区切り線</td><td>なし</td><td></td></tr>
<tr><td>地図</td><td>なし</td><td></td></tr>
</tbody></table>
<h3>赤い図形</h3>
<table><tbody><tr><th>機能</th><th>キー</th><th>同じキーの Excel 標準の動き</th></tr>
<tr><td>赤い円</td><td><kbd>Ctrl+Shift+C</kbd></td><td></td></tr>
<tr><td>赤い四角</td><td><kbd>Ctrl+Shift+R</kbd></td><td></td></tr>
<tr><td>赤い角丸四角</td><td><kbd>Ctrl+Shift+M</kbd></td><td></td></tr>
<tr><td>赤い矢印</td><td><kbd>Ctrl+Shift+L</kbd></td><td>フィルター：図形の無いシートでは使える</td></tr>
</tbody></table>
<h3>書式</h3>
<table><tbody><tr><th>機能</th><th>キー</th><th>同じキーの Excel 標準の動き</th></tr>
<tr><td>赤枠</td><td><kbd>Ctrl+R</kbd></td><td>右へコピー：図形を選んでいないときは使える</td></tr>
<tr><td>赤矢印</td><td><kbd>Ctrl+Y</kbd></td><td>やり直し：図形を選んでいないときは使える</td></tr>
<tr><td>黒枠</td><td><kbd>Ctrl+K</kbd></td><td>リンク：図形を選んでいないときは使える</td></tr>
<tr><td>太く</td><td><kbd>Ctrl+F8</kbd></td><td>窓の大きさの変更：使えなくなる</td></tr>
<tr><td>細く</td><td><kbd>Ctrl+F9</kbd></td><td>窓の最小化：使えなくなる</td></tr>
<tr><td>矢印の向き</td><td><kbd>Ctrl+Shift+A</kbd></td><td>関数の引数の挿入：使えなくなる</td></tr>
</tbody></table>
<h3>吹き出し・文字</h3>
<table><tbody><tr><th>機能</th><th>キー</th><th>同じキーの Excel 標準の動き</th></tr>
<tr><td>吹き出しの向き</td><td><kbd>Ctrl+G</kbd></td><td>ジャンプ：図形を選んでいないときは使える</td></tr>
<tr><td>文字を貼る</td><td><kbd>Ctrl+T</kbd></td><td>テーブルの作成：図形を選んでいないときは使える</td></tr>
<tr><td>編集</td><td><kbd>Ctrl+Shift+X</kbd></td><td></td></tr>
<tr><td>番号（1：）</td><td>なし</td><td></td></tr>
<tr><td>丸番号（①：）</td><td><kbd>Ctrl+2</kbd></td><td>太字：図形を選んでいないときは使える</td></tr>
</tbody></table>
<h3>選択・移動</h3>
<table><tbody><tr><th>機能</th><th>キー</th><th>同じキーの Excel 標準の動き</th></tr>
<tr><td>セルの図形</td><td><kbd>Ctrl+Shift+S</kbd></td><td></td></tr>
<tr><td>一番手前</td><td><kbd>Ctrl+Shift+F</kbd></td><td>フォントの設定：使えなくなる</td></tr>
<tr><td>左上へ</td><td><kbd>Ctrl+U</kbd></td><td>下線：図形の無いシートでは使える</td></tr>
<tr><td>左下へ</td><td><kbd>Ctrl+B</kbd></td><td>太字：図形の無いシートでは使える</td></tr>
<tr><td>右上へ</td><td>なし</td><td></td></tr>
<tr><td>右下へ</td><td>なし</td><td></td></tr>
</tbody></table>
<h3>図形パレット・渡す</h3>
<table><tbody><tr><th>機能</th><th>キー</th><th>同じキーの Excel 標準の動き</th></tr>
<tr><td>パレットを開く</td><td><kbd>Ctrl+Shift+W</kbd></td><td></td></tr>
<tr><td>図形パレットに登録</td><td>なし</td><td></td></tr>
<tr><td>PDFに出力</td><td>なし</td><td></td></tr>
<tr><td>セル範囲を画像に</td><td><kbd>Ctrl+P</kbd></td><td>印刷：図形の無いシートでは使える</td></tr>
<tr><td>図形を画像に</td><td><kbd>Ctrl+Shift+P</kbd></td><td>フォントの設定：図形を選んでいないときは使える</td></tr>
</tbody></table>
<div className="note"><p>ボタンにカーソルを合わせると、今のキーが出ます。ボタンを押したあとも、下の欄にしばらくキーが出ます。</p>
</div>
<h2 id="config">線の太さとキーを変える</h2>
<figure><img src="/tools/manual-maker/images/k1.png" width={1100} height={470} loading="lazy" alt="設定・使い方のグループのボタン" decoding="async" /></figure>
<ol><li>［設定・使い方］の［太さとキー］を押す</li>
<li>キーを変える機能の行を選ぶ</li>
<li>使いたいキーを、そのまま押す</li>
<li>［保存］を押す</li>
</ol>
<figure><img src="/tools/manual-maker/images/k2.png" width={776} height={719} loading="lazy" alt="線の太さとキーの設定の窓" decoding="async" /></figure>
<ul><li>使えるのは、<kbd>Ctrl</kbd> か <kbd>Ctrl+Shift</kbd> と一緒に押す英数字・記号と、<kbd>F1</kbd>〜<kbd>F12</kbd> です。<kbd>Alt</kbd> は使えません</li>
<li><kbd>Delete</kbd> を押すと、その機能のキーが無くなります</li>
<li>Excel 標準のキーと重なるときは、右の列でお知らせします</li>
<li>2つの機能に同じキーは付けられません</li>
<li>上の欄では、赤枠・赤矢印・黒枠と、足す赤い図形の太さと大きさを変えられます</li>
<li>［すべて初めの値に戻す］で、初めの値に戻せます</li>
</ul>
<p>設定は、この PC のどのブックでも同じになります。</p>
<h2 id="faq">困ったとき</h2>
<h3>画像が出ない</h3>
<p>ブックの名前や場所を変えたあとなら、［つなぎ直す］で直せます。くわしくは<a href="/tools/manual-maker/screenshot#relink">画像が出なくなったとき</a>を見てください。</p>
<h3>［スクショを貼る］で貼れない</h3>
<p>ブックを一度保存してください。保存してあるときは、画面を撮り直してから、もう一度押してください。</p>
<h3>Ctrl+P で印刷が開かない</h3>
<p>図形のあるシートでは、画像の出力になります。印刷は［ファイル］→［印刷］から開けます。［太さとキー］で別のキーに変えることもできます。</p>
<h3>人に渡したら画像が出ないと言われた</h3>
<p>ブックだけでは画像が出ません。<a href="/tools/manual-maker/export#pdf">PDF に出力</a>して渡してください。</p>
<h3>PDF に出力できない</h3>
<p>目次に画像を1枚以上登録し、ブックを保存してから押してください。シートの保護も外してください。</p>
<h3>目印や区切り線が出ない</h3>
<p>［目次］の［目印］［区切り線］が押された状態になっているかを見てください。目次に登録した画像が無いシートには出ません。</p>
<h3>マクロの設定は要りますか</h3>
<p>「VBA プロジェクト オブジェクト モデルへのアクセスを信頼する」の設定は要りません。</p>
<h3>リボンにタブが出なくなった</h3>
<p>置いたファイルを移したり消したりしていないかを見てください。場所を変えたときは、<a href="/tools/manual-maker/install#register">STEP 4</a> で登録し直します。</p>
<h3>ボタンの使い方を知りたい</h3>
<p><a href="/tools/manual-maker#helpmode">使い方モード</a>にしてからボタンを押すと、そのボタンの説明が開きます。</p>
<h3>使い方をもう一度練習したい</h3>
<p>［はじめての方へ］は何度でも押せます。見本は新しいブックに作るので、今のブックは変わりません。</p>
<h2 id="hole">おまけ：ブラックホール</h2>
<p>Excel の画面の上を、ブラックホールが周りを歪ませながら漂います。手順書づくりには関係の無い、息抜きの機能です。</p>
<figure><a href="/tools/manual-maker/images/h1.png" title="押すと大きく見られます"><img src="/tools/manual-maker/images/h1.png" width={1424} height={844} loading="lazy" alt="Excel の画面の上を、三つのブラックホールが漂っている画面" decoding="async" /></a><figcaption>3個出したところ。画像を押すと、大きく見られます</figcaption></figure>
<ul><li>［設定・使い方］のブラックホールのボタンを押すと始まります</li>
<li>画面をクリックするか、キーを押すと止まります</li>
<li>画面の上に重ねて見せているだけで、ブックの中身は変わりません</li>
</ul>
<h3>個数と大きさを決める</h3>
<ol><li>ブラックホールのボタンの右の▼を押し、［個数と大きさの設定］を押す</li>
<li>個数（1〜10）と大きさ（10〜100）を決める</li>
</ol>
<figure><img src="/tools/manual-maker/images/h2.png" width={486} height={275} loading="lazy" alt="ブラックホールの個数と大きさの設定の窓" decoding="async" /></figure>
      <MmPager current="keys" />
    </>
  );
}
