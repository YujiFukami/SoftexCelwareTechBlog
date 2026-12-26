import type { Metadata } from "next";
import { MmPager } from "../MmNav";

// 原稿：マニュアルメーカーの解説ページの下書き (screenshot.html) から写した物
export const metadata: Metadata = {
  title: "スクショを貼る - マニュアルメーカー",
  description: "画面写真を貼る手順と、画像のフォルダの扱い方です。",
};

export default function ManualMakerScreenshotPage() {
  return (
    <>
      <h1>スクショを貼る</h1>
      <p className="mm-lead">画面写真を貼る手順と、画像のフォルダの扱い方です。</p>
      <div className="toc"><ul><li><a href="#paste">貼る</a></li>
<li><a href="#extern">Ctrl+V で貼った画像を、まとめて外に保存する</a></li>
<li><a href="#folder">画像はブックの隣のフォルダに入る</a></li>
<li><a href="#relink">画像が出なくなったとき：つなぎ直す</a></li>
<li><a href="#cleanup">使っていない画像を整理する</a></li>
</ul>
</div>
<h2 id="paste">貼る</h2>
<ol><li>画面を撮る（例：<kbd>Win+Shift+S</kbd>）</li>
<li>画像の左上にするセルを選ぶ</li>
<li>［スクショを貼る］を押す</li>
</ol>
<figure><img src="/tools/manual-maker/images/s1.png" width={952} height={670} loading="lazy" alt="セルを選んで、スクショを貼るを押す画面" decoding="async" /></figure>
<ul><li>先にブックを保存しておいてください</li>
<li>画像のファイルを1つコピーしているときも、同じボタンで貼れます</li>
<li>初めはショートカットキーが付いていません。<a href="/tools/manual-maker/keys#config">［太さとキー］</a>で付けられます</li>
<li>いつもの貼り付け（<kbd>Ctrl+V</kbd>）で貼った画像は、ブックの中に入ります。あとから<a href="#extern">［外に保存］</a>で、まとめて外に出せます</li>
</ul>
<h2 id="extern">Ctrl+V で貼った画像を、まとめて外に保存する</h2>
<p>いつもの貼り付け（<kbd>Ctrl+V</kbd>）や、Excel の［挿入］で入れた画像は、ブックの中に入ります。［外に保存］を押すと、ブックの中の画像を探して、ブックの隣のフォルダに移します。</p>
<figure><img src="/tools/manual-maker/images/x1.png" width={952} height={670} loading="lazy" alt="外に保存を押す所と、終わったあとの知らせ" decoding="async" /></figure>
<ol><li>ブックを保存する</li>
<li>［スクショ］の［外に保存］を押す</li>
<li>枚数と大きさを確かめて［OK］を押す（ブックをいったん閉じて、開き直します）</li>
</ol>
<ul><li>開いているシートだけでなく、全部のシートの画像が対象です</li>
<li>画像の場所や見た目は変わりません</li>
<li>もう外に保存してある画像は、そのままです</li>
<li>アイコンや特別な形の図は、ブックの中に残ります</li>
<li>できるのは、パスワードの付いていない .xlsx と .xlsm のブックです。読み取り専用で開いているときはできません</li>
</ul>
<div className="warn"><p>この操作は［元に戻す］で戻せません。外に保存する前のブックは <code>%APPDATA%\ManualMakerDNA\つなぎ直し前</code> に残ります（同じ名前のブックは、最後の1回分だけ）。</p>
</div>
<h2 id="folder">画像はブックの隣のフォルダに入る</h2>
<figure><img src="/tools/manual-maker/images/d_folder.png" width={1140} height={593} loading="lazy" alt="ブックと、その隣にできる画像フォルダ" decoding="async" /><figcaption>実際の画面を簡単にした図です。</figcaption></figure>
<p>画像は「（ブックの名前）_画像」というフォルダに PNG で保存します。シートはその画像を表示しているだけなので、ブックの大きさはほとんど増えません。</p>
<table><tbody><tr><th>10枚の画像を入れたブック</th><th>大きさ</th></tr>
<tr><td>ブックの中に入れたとき</td><td>約 9.3 MB</td></tr>
<tr><td>マニュアルメーカーで貼ったとき</td><td>約 11 KB（画像のフォルダは別）</td></tr>
</tbody></table>
<p>試し用の画像で1回測った値です。画像の大きさや枚数で変わります。</p>
<p>［フォルダ］を押すと、画像のフォルダが開きます。</p>
<div className="warn"><p>ブックを別の場所へ移すときは、画像のフォルダも一緒に移してください。人に渡すときは、<a href="/tools/manual-maker/export">PDF</a> にするのが確実です。</p>
</div>
<h2 id="relink">画像が出なくなったとき：つなぎ直す</h2>
<p>ブックの名前や場所を変えると、画像が見つからなくなることがあります。見つからない画像があるブックを開くと、下の欄でお知らせします。</p>
<figure><img src="/tools/manual-maker/images/s2.png" width={952} height={803} loading="lazy" alt="画像が見つからないときの画面" decoding="async" /></figure>
<ol><li>ブックを保存する</li>
<li>［つなぎ直す］を押す</li>
<li>画像のフォルダが見つからないときは、フォルダを選ぶ窓が出るので選ぶ</li>
<li>確認の窓で進める（ブックをいったん閉じて、開き直します）</li>
</ol>
<figure><img src="/tools/manual-maker/images/s3.png" width={952} height={670} loading="lazy" alt="つなぎ直して画像が戻った画面" decoding="async" /></figure>
<ul><li>つなぎ直せるのは、パスワードの付いていない .xlsx と .xlsm のブックです</li>
<li>この操作は［元に戻す］で戻せません。つなぎ直す前のブックは <code>%APPDATA%\ManualMakerDNA\つなぎ直し前</code> に残ります</li>
<li>ブックの名前を変えたときは、画像を今のブックの名前のフォルダに入れ直します。前のフォルダの画像が残ることがあります</li>
</ul>
<h2 id="cleanup">使っていない画像を整理する</h2>
<p>シートから画像を消しても、フォルダの画像は残ります。要らなくなった画像は、まとめて片付けられます。</p>
<ol><li>ブックを保存する（保存した内容をもとに調べます）</li>
<li>［整理］を押す</li>
<li>どのシートにも出ていない画像が並ぶので、残したい画像のチェックを外す</li>
<li>［○枚をごみ箱へ移す］を押す</li>
</ol>
<figure><img src="/tools/manual-maker/images/s4.png" width={776} height={599} loading="lazy" alt="使っていない画像の整理の窓" decoding="async" /></figure>
<ul><li>画像をダブルクリックすると、大きく見られます</li>
<li>並ぶのは、マニュアルメーカーが保存した画像だけです。自分で入れたファイルは出ません</li>
<li>ごみ箱の無い場所（ネットワーク上のフォルダなど）では、元に戻せないことを先にお知らせします</li>
</ul>
<div className="warn"><p>別のフォルダへ写したブックが同じ画像を使っているかどうかは、調べられません。写した先で使っている画像は、チェックを外してください。</p>
</div>
      <MmPager current="screenshot" />
    </>
  );
}
