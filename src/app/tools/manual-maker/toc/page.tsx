import type { Metadata } from "next";
import { MmPager } from "../MmNav";

// 原稿：マニュアルメーカーの解説ページの下書き (toc.html) から写した物
export const metadata: Metadata = {
  title: "目次・区切り線・地図 - マニュアルメーカー",
  description: "ページの分け方と、目的のページへの移動のしかたです。",
};

export default function ManualMakerTocPage() {
  return (
    <>
      <h1>目次・区切り線・地図</h1>
      <p className="mm-lead">ページの分け方と、目的のページへの移動のしかたです。</p>
      <div className="toc"><ul><li><a href="#movie">動画で見る</a></li>
<li><a href="#register">目次に登録する</a></li>
<li><a href="#show">目印と区切り線を隠す・出す</a></li>
<li><a href="#move">前へ・次へ</a></li>
<li><a href="#map">地図で見渡す</a></li>
<li><a href="#range">ページの範囲を選ぶ</a></li>
</ul>
</div>
<h2 id="movie">動画で見る</h2>
<figure><video src="/tools/manual-maker/images/toc.mp4" controls muted playsInline preload="none" poster="/tools/manual-maker/images/toc_poster.png" width={1424} height={876}></video><figcaption>動画（18秒・音なし）：次へ、地図、範囲の動き</figcaption></figure>
<h2 id="register">目次に登録する</h2>
<ol><li>ページの先頭にする画像を選ぶ</li>
<li>［登録／解除］を押す（<kbd>Ctrl+M</kbd>）</li>
</ol>
<figure><img src="/tools/manual-maker/images/t1.png" width={952} height={670} loading="lazy" alt="二番目に登録した画像の目印と、ページの区切り線" decoding="async" /></figure>
<ul><li>登録した画像の左上に「目次 1」のような目印が付きます</li>
<li>登録した画像ごとに、新しいページになります。区切りの線は、画像の1行上に出ます</li>
<li>最初に登録した画像より上（題名など）は、1ページ目に入ります</li>
<li>もう一度押すと、登録を外します</li>
</ul>
<h2 id="show">目印と区切り線を隠す・出す</h2>
<figure><img src="/tools/manual-maker/images/t5.png" width={927} height={866} loading="lazy" alt="目印と区切り線を出しているときと、隠しているとき" decoding="async" /></figure>
<p>［目印］と［区切り線］を押すたびに、表示を切り替えます。どちらも画面に重ねて見せているだけで、ブックには書き込みません。印刷・PDF・ほかの人の PC には出ません。</p>
<h2 id="move">前へ・次へ</h2>
<figure><img src="/tools/manual-maker/images/t2.png" width={952} height={803} loading="lazy" alt="次へを押して、目次の二番目へ移った画面" decoding="async" /></figure>
<p>［次へ］（<kbd>Ctrl+.（ピリオド）</kbd>）と［前へ］（<kbd>Ctrl+,（カンマ）</kbd>）で、目次の画像を順に画面の左上に出します。最後まで来ると最初へ回ります。下の欄に「目次 2/3」のように、今いる所が出ます。</p>
<h2 id="map">地図で見渡す</h2>
<ol><li>［地図］を押す</li>
<li>右端に出た地図の、番号か場所を押す</li>
</ol>
<figure><a href="/tools/manual-maker/images/t3.png" title="押すと大きく見られます"><img src="/tools/manual-maker/images/t3.png" width={1424} height={770} loading="lazy" alt="シートの地図を出した画面" decoding="async" /></a><figcaption>画像を押すと、大きく見られます</figcaption></figure>
<table><tbody><tr><th>地図の印</th><th>意味</th></tr>
<tr><td>①②③</td><td>ページの番号</td></tr>
<tr><td>青い点線</td><td>ページの区切り</td></tr>
<tr><td>オレンジの枠</td><td>今、画面に見えている所</td></tr>
<tr><td>赤い点</td><td>選んでいるセル</td></tr>
</tbody></table>
<ul><li>地図をダブルクリックすると、その場所のセルを選びます</li>
<li>地図の上でマウスのホイールを回すと、上下に動きます</li>
<li>もう一度［地図］を押すか、地図の×を押すと閉じます</li>
</ul>
<h2 id="range">ページの範囲を選ぶ</h2>
<figure><img src="/tools/manual-maker/images/t4.png" width={952} height={710} loading="lazy" alt="範囲を押して、ページの中身が収まるセルを選んだ画面" decoding="async" /></figure>
<p>［範囲］（<kbd>Ctrl+/</kbd>）を押すと、今いるページの中身が収まるセルをまとめて選びます。PDF の1ページと同じ中身です。目印の所の、何も入っていないセルをダブルクリックしても選べます。</p>
<p>選んだまま<a href="/tools/manual-maker/export#cells">セル範囲を画像に出力</a>すると、そのページだけの画像になります。</p>
      <MmPager current="toc" />
    </>
  );
}
