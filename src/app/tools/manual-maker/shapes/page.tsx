import type { Metadata } from "next";
import { MmPager } from "../MmNav";

// 原稿：マニュアルメーカーの解説ページの下書き (shapes.html) から写した物
export const metadata: Metadata = {
  title: "赤枠・吹き出し・図形 - マニュアルメーカー",
  description: "画面写真に説明を書き足す道具の使い方です。",
};

export default function ManualMakerShapesPage() {
  return (
    <>
      <h1>赤枠・吹き出し・図形</h1>
      <p className="mm-lead">画面写真に説明を書き足す道具の使い方です。</p>
      <div className="toc"><ul><li><a href="#red">赤い図形を足す</a></li>
<li><a href="#format">図形の書式をそろえる</a></li>
<li><a href="#callout">吹き出しと文字</a></li>
<li><a href="#number">番号を付ける</a></li>
<li><a href="#pick">図形を選ぶ・四隅へ移る</a></li>
<li><a href="#palette">図形パレット</a></li>
</ul>
</div>
<h2 id="red">赤い図形を足す</h2>
<figure><img src="/tools/manual-maker/images/f_red.png" width={1052} height={600} loading="lazy" alt="赤い図形のボタンと、足した図形" decoding="async" /></figure>
<ol><li>囲みたい所のセルを選ぶ</li>
<li>［赤い図形］の円・四角・角丸四角・矢印のどれかを押す</li>
</ol>
<p>ボタンで押すと、選んでいるセルの大きさで出ます。キーで押すと、マウスのカーソルの位置に、決まった大きさで出ます。</p>
<table><tbody><tr><th>図形</th><th>キー</th></tr>
<tr><td>赤い円</td><td><kbd>Ctrl+Shift+C</kbd></td></tr>
<tr><td>赤い四角</td><td><kbd>Ctrl+Shift+R</kbd></td></tr>
<tr><td>赤い角丸四角</td><td><kbd>Ctrl+Shift+M</kbd></td></tr>
<tr><td>赤い矢印（先がカーソルの位置）</td><td><kbd>Ctrl+Shift+L</kbd></td></tr>
</tbody></table>
<p>線の太さと、キーで出すときの大きさは、<a href="/tools/manual-maker/keys#config">設定</a>で変えられます。</p>
<h2 id="format">図形の書式をそろえる</h2>
<p>自分で描いた図形を選んでボタンを押すと、手順書向きの見た目になります。</p>
<figure><img src="/tools/manual-maker/images/f_format.png" width={627} height={465} loading="lazy" alt="赤枠・赤矢印・黒枠を押す前と押した後" decoding="async" /></figure>
<table><tbody><tr><th>ボタン</th><th>変わり方</th><th>キー</th></tr>
<tr><td>赤枠</td><td>四角や円を、中が透明の赤い枠にする。文字の入った図形・線・画像は変えない</td><td><kbd>Ctrl+R</kbd></td></tr>
<tr><td>赤矢印</td><td>線を赤い矢印にする</td><td><kbd>Ctrl+Y</kbd></td></tr>
<tr><td>黒枠</td><td>画像に黒い枠を付ける</td><td><kbd>Ctrl+K</kbd></td></tr>
<tr><td>太く／細く</td><td>線の太さを 1.2 倍／0.8 倍にする</td><td><kbd>Ctrl+F8</kbd>／<kbd>Ctrl+F9</kbd></td></tr>
<tr><td>矢印の向き</td><td>押すたびに、終わり → 両端 → なし → 始め と変える</td><td><kbd>Ctrl+Shift+A</kbd></td></tr>
</tbody></table>
<figure><img src="/tools/manual-maker/images/f_arrow.png" width={927} height={168} loading="lazy" alt="矢印の向きを押すたびの変わり方" decoding="async" /></figure>
<h2 id="callout">吹き出しと文字</h2>
<p>吹き出しは、Excel の［挿入］→［図形］か、<a href="#palette">図形パレット</a>に足した標準の図形で描きます。描いたあとに使うボタンは、次の所にあります。</p>
<figure><img src="/tools/manual-maker/images/f_ribbon.png" width={928} height={204} loading="lazy" alt="吹き出し・文字、選択・移動、図形パレットのグループのボタン" decoding="async" /></figure>
<h3>吹き出しの向き</h3>
<figure><img src="/tools/manual-maker/images/f_callout.png" width={927} height={297} loading="lazy" alt="吹き出しの先が八か所を回る順番" decoding="async" /></figure>
<p>吹き出しを選んで［吹き出しの向き］を押すたびに（<kbd>Ctrl+G</kbd>）、先が時計回りに8か所を動きます。四角・角丸四角・円・雲の吹き出しで使えます。</p>
<h3>文字を入れる</h3>
<ul><li>［文字を貼る］（<kbd>Ctrl+T</kbd>）：コピーしてある文字を、選んだ図形に入れます。前の文字は入れ替わります</li>
<li>［編集］（<kbd>Ctrl+Shift+X</kbd>）：図形の文字を窓で書き直します。窓の中では <kbd>Enter</kbd> で改行、<kbd>Ctrl+Enter</kbd> で決定です</li>
</ul>
<h2 id="number">番号を付ける</h2>
<figure><img src="/tools/manual-maker/images/f_num.png" width={627} height={245} loading="lazy" alt="番号と丸番号を付ける前と付けた後" decoding="async" /></figure>
<ol><li>番号を付ける図形を選ぶ</li>
<li>［番号］か［丸番号］を押す（丸番号は <kbd>Ctrl+2</kbd>）</li>
<li>窓の番号を確かめて［決定］を押す</li>
</ol>
<figure><img src="/tools/manual-maker/images/f_numform.png" width={316} height={187} loading="lazy" alt="番号を付ける窓" decoding="async" /></figure>
<ul><li>窓には、次の番号が初めから入っています</li>
<li>番号が付いている図形で押すと、新しい番号と入れ替わります</li>
<li>窓を空にして決定すると、番号が外れます</li>
<li>丸番号は 50 まで付けられます</li>
</ul>
<h2 id="pick">図形を選ぶ・四隅へ移る</h2>
<h3>セルにかかる図形をまとめて選ぶ</h3>
<figure><img src="/tools/manual-maker/images/f_pick.png" width={1274} height={454} loading="lazy" alt="セルを選んで、かかっている図形をまとめて選ぶ" decoding="async" /></figure>
<ol><li>図形にかかるセルを選ぶ</li>
<li>［セルの図形］を押す（<kbd>Ctrl+Shift+S</kbd>）</li>
</ol>
<p>少しでもかかっている図形は、全部選ばれます。下にある画像も一緒に選ばれます。</p>
<h3>一番手前の図形を選ぶ</h3>
<p>［一番手前］（<kbd>Ctrl+Shift+F</kbd>）は、キーで押すとカーソルの下の、ボタンで押すと画面に見えている中の、一番手前の図形を選びます。</p>
<h3>四隅へ移る</h3>
<p>［選択・移動］の右の4つの矢印で、図形のある範囲の端へ移ります。左上（C3 のセル）は <kbd>Ctrl+U</kbd>、左下は <kbd>Ctrl+B</kbd> です。</p>
<h2 id="palette">図形パレット</h2>
<p>よく使う図形を、キー1つで呼び出す窓です。Excel 標準の図形と、自分で登録した図形を並べられます。</p>
<figure><img src="/tools/manual-maker/images/p1.png" width={636} height={379} loading="lazy" alt="図形パレットの窓" decoding="async" /><figcaption>「説明の枠」は、登録した図形の例です</figcaption></figure>
<ol><li>［パレットを開く］を押す（<kbd>Ctrl+Shift+W</kbd>）</li>
<li>使いたい図形のキーを1つ押す（例：<kbd>R</kbd> で四角形）</li>
<li>標準の図形なら、そのままシートの上でドラッグして描く。登録した図形なら、そのまま貼られる</li>
</ol>
<table><tbody><tr><th>初めの割り当て</th><th>図形</th></tr>
<tr><td><kbd>F</kbd></td><td>フリーフォーム</td></tr>
<tr><td><kbd>C</kbd></td><td>円</td></tr>
<tr><td><kbd>R</kbd></td><td>四角形</td></tr>
<tr><td><kbd>A</kbd></td><td>線矢印</td></tr>
<tr><td><kbd>M</kbd></td><td>右矢印</td></tr>
<tr><td><kbd>D</kbd></td><td>下矢印</td></tr>
<tr><td><kbd>T</kbd></td><td>角丸四角形</td></tr>
</tbody></table>
<h3>自分の図形を登録する</h3>
<ol><li>登録する図形を選ぶ</li>
<li>［図形パレット］の［登録］を押す</li>
</ol>
<p>空いているキーが自動で付きます。登録した図形はこの PC に保存され、どのブックでも使えます。</p>
<div className="note"><p>登録するときと、登録した図形を貼るときは、コピーしてある中身が入れ替わります。</p>
</div>
<h3>名前・キー・並びを変える</h3>
<figure><img src="/tools/manual-maker/images/p2.png" width={636} height={499} loading="lazy" alt="図形パレットの設定の窓" decoding="async" /></figure>
<p>［図形パレット］の［設定］で、名前とキーと並び順を変えたり、標準の図形を足したり、要らない図形を消したりできます。［保存］を押すと変わります。</p>
      <MmPager current="shapes" />
    </>
  );
}
