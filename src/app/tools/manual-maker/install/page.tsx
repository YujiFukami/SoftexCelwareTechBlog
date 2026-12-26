import type { Metadata } from "next";
import { MmPager } from "../MmNav";

// 原稿：マニュアルメーカーの解説ページの下書き (install.html) から写した物
export const metadata: Metadata = {
  title: "導入・更新・外し方 - マニュアルメーカー",
  description: "ダウンロードしてから、リボンに「マニュアルメーカー」タブが出るまでの手順です。",
};

export default function ManualMakerInstallPage() {
  return (
    <>
      <h1>導入・更新・外し方</h1>
      <p className="mm-lead">ダウンロードしてから、リボンに「マニュアルメーカー」タブが出るまでの手順です。</p>
      <div className="toc"><ul><li><a href="#bit">STEP 1：Excel が 64 ビットか 32 ビットかを確かめる</a></li>
<li><a href="#download">STEP 2：ファイルをダウンロードする</a></li>
<li><a href="#unblock">STEP 3：ファイルのブロックを外す</a></li>
<li><a href="#always">STEP 4：Excel を起動するたびに読み込むようにする</a></li>
<li><a href="#check">STEP 5：リボンを確かめる</a></li>
<li><a href="#update">更新する</a></li>
<li><a href="#uninstall">外す</a></li>
<li><a href="#req">動作要件</a></li>
</ul>
</div>
<h2 id="bit">STEP 1：Excel が 64 ビットか 32 ビットかを確かめる</h2>
<ol><li>Excel の［ファイル］→［アカウント］→［Excel のバージョン情報］を押す</li>
<li>いちばん上の行の終わりの「64 ビット」か「32 ビット」を見る</li>
</ol>
<figure><img src="/tools/manual-maker/images/d_ver.png" width={1140} height={450} loading="lazy" alt="Excel のバージョン情報で、ビット数が書いてある所" decoding="async" /><figcaption>実際の画面を簡単にした図です。</figcaption></figure>
<h2 id="download">STEP 2：ファイルをダウンロードする</h2>
<a className="dl" href="https://yujifukami.github.io/IKI-ManualMaker/" target="_blank" rel="noopener noreferrer"><b>配布ページを開く</b><span>64 ビット用と 32 ビット用のファイルがあります</span></a><ol><li>上のボタンで配布ページを開く</li>
<li>STEP 1 で見たビット数と同じファイルをダウンロードする</li>
<li>ダウンロードしたファイルを、消さない場所に移す（例：ドキュメントの中に「マニュアルメーカー」フォルダを作って、そこに置く）</li>
</ol>
<table><tbody><tr><th>Excel</th><th>ファイル</th></tr>
<tr><td>64 ビット</td><td>ManualMaker-64bit.xll</td></tr>
<tr><td>32 ビット</td><td>ManualMaker-32bit.xll（まだ動作を確かめていません）</td></tr>
</tbody></table>
<div className="note"><p>Excel はファイルの場所を覚えて、毎回そこから読み込みます。登録したあとで場所を変えると、読み込めなくなります。</p>
</div>
<h2 id="unblock">STEP 3：ファイルのブロックを外す</h2>
<p>インターネットからダウンロードしたアドインは、そのままでは Excel が読み込みを止めます。</p>
<ol><li>置いたファイルを右クリックして［プロパティ］を押す</li>
<li>［全般］の下の「セキュリティ」の［許可する］にチェックを入れて［OK］を押す</li>
</ol>
<figure><img src="/tools/manual-maker/images/d_prop.png" width={1140} height={600} loading="lazy" alt="xll ファイルのプロパティの、許可するのチェック" decoding="async" /><figcaption>実際の画面を簡単にした図です。</figcaption></figure>
<ul><li>［許可する］が無いときは、ブロックされていません。そのまま次へ進んでください</li>
<li>会社の PC では、会社の設定で使えないことがあります。そのときは PC を管理している方に相談してください</li>
</ul>
<h2 id="always">STEP 4：Excel を起動するたびに読み込むようにする</h2>
<ol><li>置いたファイルをダブルクリックする（Excel が開き、リボンに「マニュアルメーカー」タブが出ます）</li>
<li>有効にするかを聞く窓が出たら、有効にする方を押す</li>
<li>［設定・使い方］の［常に読み込む］を押す（ボタンの色が変わります）</li>
</ol>
<figure><img src="/tools/manual-maker/images/k4.png" width={926} height={309} loading="lazy" alt="常に読み込むのボタン" decoding="async" /></figure>
<p>次に Excel を起動したときから、いつも読み込みます。</p>
<ul><li>やめるときは、もう一度［常に読み込む］を押します。今の Excel では、閉じるまで使えます</li>
<li>ファイルを別の場所へ動かしたときは、動かした先のファイルをダブルクリックで開いて、もう一度［常に読み込む］を押します</li>
</ul>
<h3 id="register">Excel のオプションから登録する方法</h3>
<p>［常に読み込む］を使わずに、Excel の画面から登録することもできます。どちらか片方だけで足ります。</p>
<ol><li>Excel の［ファイル］→［オプション］→［アドイン］を開く</li>
<li>下の「管理」で「Excel アドイン」を選んで［設定］を押す</li>
</ol>
<figure><img src="/tools/manual-maker/images/d_opt.png" width={1140} height={578} loading="lazy" alt="Excel のオプションのアドインの画面" decoding="async" /><figcaption>実際の画面を簡単にした図です。</figcaption></figure>
<ol start={3}><li>［参照］を押し、置いたファイルを選んで［OK］を押す</li>
<li>一覧の「マニュアルメーカー」にチェックが付いていることを確かめて［OK］を押す</li>
</ol>
<figure><img src="/tools/manual-maker/images/d_addin.png" width={1140} height={518} loading="lazy" alt="Excel アドインの一覧" decoding="async" /><figcaption>実際の画面を簡単にした図です。</figcaption></figure>
<h2 id="check">STEP 5：リボンを確かめる</h2>
<p>Excel をすべて閉じて、起動し直します。リボンに「マニュアルメーカー」タブが出れば完了です。</p>
<figure><a href="/tools/manual-maker/images/ribbon.png" title="押すと大きく見られます"><img src="/tools/manual-maker/images/ribbon.png" width={1682} height={142} loading="lazy" alt="マニュアルメーカーのリボン" decoding="async" /></a><figcaption>画像を押すと、大きく見られます</figcaption></figure>
<p>続けて［設定・使い方］の［はじめての方へ］を押すと、見本の手順書の上で使い方を順に案内します。文章で読むときは<a href="/tools/manual-maker/quickstart">クイックスタート</a>へ進んでください。</p>
<h2 id="update">更新する</h2>
<p>新しい版が出ているかを、1日に1回、自動で確かめます。出ているときは、下の欄で1回お知らせし、［更新確認］のボタンが「新しい版 1.2.0」のような表示に変わって赤い丸が付きます。</p>
<figure><img src="/tools/manual-maker/images/k5.png" width={926} height={309} loading="lazy" alt="新しい版が出て、赤い丸が付いたボタン" decoding="async" /><figcaption>版の番号は例です</figcaption></figure>
<ol><li>赤い丸の付いたボタンを押す</li>
<li>変わったことを読んで［OK］を押す（ダウンロードして入れ替えます）</li>
<li>Excel をすべて閉じて、起動し直す</li>
</ol>
<figure><img src="/tools/manual-maker/images/d_upd.png" width={760} height={420} loading="lazy" alt="新しい版に入れ替えるかを聞く窓" decoding="async" /><figcaption>実際の画面を簡単にした図です。</figcaption></figure>
<ul><li>［OK］を押すまで、入れ替えません。開いているブックはそのままで、起動し直すまでは今の版のまま使えます</li>
<li>すぐに確かめたいときは、［更新確認］を押します</li>
<li>自動で確かめるときは、配布ページにある版の情報を読むだけです。ブックの中身や、使っている人の情報は送りません</li>
<li>自動で確かめるのをやめるときは、ボタンの右の▼を押して［1日に1回、自動で確かめる］のチェックを外します</li>
</ul>
<h3 id="manual">手で入れ替える（1.0.0 から更新するとき・入れ替えに失敗したとき）</h3>
<p>1.0.0 には、入れ替えの機能がありません。1回だけ、次の手順で入れ替えてください。次の版からは、ボタンで入れ替えられます。</p>
<ol><li><a href="https://yujifukami.github.io/IKI-ManualMaker/" target="_blank" rel="noopener noreferrer">配布ページ</a>から、新しいファイルをダウンロードする</li>
<li>Excel をすべて閉じる</li>
<li>前と同じ場所・同じ名前で上書きする</li>
<li>STEP 3 のブロックを外す操作を、もう一度する</li>
<li>Excel を開く（登録はそのまま使えます）</li>
</ol>
<h2 id="uninstall">外す</h2>
<ol><li>［設定・使い方］の［常に読み込む］を押して、オフにする</li>
<li>Excel をすべて閉じる</li>
<li>置いたファイルを消す</li>
</ol>
<p>先にファイルを消してしまったときは、［ファイル］→［オプション］→［アドイン］→ 管理「Excel アドイン」→［設定］で、「マニュアルメーカー」のチェックを外してください。</p>
<p>作った手順書と画像のフォルダは、そのまま残ります。設定は <code>%APPDATA%\ManualMakerDNA</code> に残ります。このフォルダには、設定のほかに次の物も入っています。どれも要らなければ、フォルダごと消してかまいません。</p>
<ul><li>パレットに登録した図形</li>
<li>［つなぎ直す］と［外に保存］をする前のブックの控え</li>
<li>書きかけのご意見と、ご意見の送り主の番号</li>
<li>更新の確認の記録</li>
</ul>
<h2 id="req">動作要件</h2>
<table><tbody><tr><th>項目</th><th>要件</th></tr>
<tr><td>OS</td><td>Windows 10 / 11（確かめたのは Windows 11）</td></tr>
<tr><td>Excel</td><td>Windows 版のデスクトップの Excel（確かめたのは Microsoft 365 の 64 ビット）。Mac 版・ブラウザー版では使えません</td></tr>
<tr><td>.NET Framework</td><td>4.8（Windows 11 には最初から入っています）</td></tr>
</tbody></table>
      <MmPager current="install" />
    </>
  );
}
