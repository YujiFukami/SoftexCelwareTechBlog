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
<li><a href="#register">STEP 4：Excel に登録する</a></li>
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
<ol><li><a href="https://yujifukami.github.io/IKI-ManualMaker/" target="_blank" rel="noopener noreferrer">配布ページ</a>を開く</li>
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
<h2 id="register">STEP 4：Excel に登録する</h2>
<ol><li>Excel の［ファイル］→［オプション］→［アドイン］を開く</li>
<li>下の「管理」で「Excel アドイン」を選んで［設定］を押す</li>
</ol>
<figure><img src="/tools/manual-maker/images/d_opt.png" width={1140} height={578} loading="lazy" alt="Excel のオプションのアドインの画面" decoding="async" /><figcaption>実際の画面を簡単にした図です。</figcaption></figure>
<ol start={3}><li>［参照］を押し、置いたファイルを選んで［OK］を押す</li>
<li>一覧の「マニュアルメーカー」にチェックが付いていることを確かめて［OK］を押す</li>
</ol>
<figure><img src="/tools/manual-maker/images/d_addin.png" width={1140} height={518} loading="lazy" alt="Excel アドインの一覧" decoding="async" /><figcaption>実際の画面を簡単にした図です。</figcaption></figure>
<h2 id="check">STEP 5：リボンを確かめる</h2>
<p>リボンに「マニュアルメーカー」タブが出れば完了です。</p>
<figure><a href="/tools/manual-maker/images/ribbon.png" title="押すと大きく見られます"><img src="/tools/manual-maker/images/ribbon.png" width={1424} height={142} loading="lazy" alt="マニュアルメーカーのリボン" decoding="async" /></a><figcaption>画像を押すと、大きく見られます</figcaption></figure>
<p>続けて［設定・使い方］の［はじめての方へ］を押すと、見本の手順書の上で使い方を順に案内します。文章で読むときは<a href="/tools/manual-maker/quickstart">クイックスタート</a>へ進んでください。</p>
<h2 id="update">更新する</h2>
<p>自動では更新されません。リボンの［設定・使い方］の［更新確認］を押すと配布ページが開きます。配布ページの版の方が新しいときは、次の手順で入れ替えます。</p>
<ol><li>Excel を全部閉じる</li>
<li>新しいファイルをダウンロードし、前と同じ場所・同じ名前で上書きする</li>
<li>STEP 3 のブロックを外す操作を、もう一度する</li>
<li>Excel を開く（登録はそのまま使えます）</li>
</ol>
<h2 id="uninstall">外す</h2>
<ol><li>［ファイル］→［オプション］→［アドイン］→ 管理「Excel アドイン」→［設定］を開く</li>
<li>「マニュアルメーカー」のチェックを外して［OK］を押す</li>
<li>Excel を閉じてから、置いたファイルを消す</li>
</ol>
<p>作った手順書と画像のフォルダは、そのまま残ります。設定は <code>%APPDATA%\ManualMakerDNA</code> に残ります。このフォルダには、設定のほかに、パレットに登録した図形と、つなぎ直す前のブックの控えも入っています。どれも要らなければ、フォルダごと消してかまいません。</p>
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
