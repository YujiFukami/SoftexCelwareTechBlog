import type { Metadata } from "next";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoSteps, KaisoVideo } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "ブックマーク（Excel からページ・フォルダ・ファイルを開く）",
  description:
    "Excel の数式バーの下に Chrome のようなブックマークバーを出し、よく使う Web ページ・フォルダ・Excel ファイルをすぐ開く機能の使い方です。登録・並べ替え・探し方・書き出しと読み込みも説明します。",
};

export default function KaisoBookmarkPage() {
  return (
    <KaisoGuidePage
      eyebrow="Bookmark"
      title="ブックマーク"
      lead={
        <p>
          Excel の数式バーのすぐ下に、Chrome のようなブックマークバーを出します。よく使う Web ページ・フォルダ・Excel ファイルを登録しておけば、ブラウザやエクスプローラーを行き来せずにすぐ開けます。
          フォルダにまとめられるので、数が増えてもすっきり並びます。
        </p>
      }
    >
      <KaisoSection title="出し方">
        <KaisoVideo src="/tools/kaiso/videos/bookmark.mp4" poster="/tools/kaiso/images/bookmark-movie-poster.png" caption="Ctrl+Shift+B でバーを出し、フォルダ「仕事」→「見積」→「見積（今月）」と押すと、そのブックが開きます（見本のデータ）。" />
        <KaisoImage src="/tools/kaiso/images/bookmark-ribbon.png" alt="リボンの「便利な道具」グループの［ブックマーク］ボタン" caption="「階層化」タブの「便利な道具」にある［ブックマーク］。" />
        <ul className="list-disc space-y-2 pl-5">
          <li>リボンの「階層化」タブ →「便利な道具」→［ブックマーク］</li>
          <li>キー：Ctrl+Shift+B（［ブックマーク］の［▼］→「呼び出しのキーを変える…」で変えられます）</li>
          <li><a href="/tools/kaiso/features/command-launcher" className="text-blue-700 hover:underline">コマンド呼び出し</a>で bm と打つ</li>
        </ul>
      </KaisoSection>

      <KaisoSection title="開く">
        <KaisoImage src="/tools/kaiso/images/bookmark-bar.png" alt="数式バーの下に出たブックマークバー。左に探す欄、フォルダ、Web ページ、Excel のブック、フォルダ" caption="数式バーのすぐ下に、ブックマークのバーが出ます。" />
        <KaisoImage src="/tools/kaiso/images/bookmark-folder.png" alt="フォルダ「仕事」を押して中身が出て、中のフォルダ「見積」も開いた所" caption="フォルダは押すと中身が出ます。中のフォルダは横に開きます。" />
        <p>バーの項目を押すと開きます。フォルダは押すと下に中身が出ます。バーに入りきらない分は、右の » の中にあります。</p>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="border border-gray-200 px-3 py-2">登録した物</th>
                <th className="border border-gray-200 px-3 py-2">開き方</th>
              </tr>
            </thead>
            <tbody>
              <tr><td className="border border-gray-200 px-3 py-2">Web ページ</td><td className="border border-gray-200 px-3 py-2">いつものブラウザで開く</td></tr>
              <tr><td className="border border-gray-200 px-3 py-2">フォルダ</td><td className="border border-gray-200 px-3 py-2">エクスプローラーで開く</td></tr>
              <tr><td className="border border-gray-200 px-3 py-2">Excel のブック</td><td className="border border-gray-200 px-3 py-2">今の Excel で開く（もう開いていれば前に出す）</td></tr>
              <tr><td className="border border-gray-200 px-3 py-2">ほかのファイル</td><td className="border border-gray-200 px-3 py-2">そのファイル用のアプリで開く</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          開いたらバーは閉じます（右クリックかリボンの［▼］で「開いた後も窓を出したままにする」も選べます）。ファイルやフォルダが見つからないなど開けないときは、バーの右に赤い字で理由が出ます。
        </p>
      </KaisoSection>

      <KaisoSection id="search" title="探す・キーで操作する">
        <KaisoImage src="/tools/kaiso/images/bookmark-search.png" alt="左の欄に「見積」と打って、合うブックマークが 3 件出た所" caption="左の欄に打つと、合う物がすぐ下に出ます。" />
        <ul className="list-disc space-y-2 pl-5">
          <li>バーを出したら、すぐ左の欄に打てます。名前・URL・パス・説明・フォルダ名から合う物が下に出ます（空白で区切ると、両方を含む物）。↑↓ で選んで Enter で開きます。</li>
          <li>欄が空のときは ←→ でバーの項目を選び、↓ でフォルダを開き、Enter で開きます。</li>
          <li>Esc で閉じます（欄に字があれば先に消します）。バーの外をクリックしても閉じます。</li>
          <li>コマンド呼び出しでブックマークの名前を打っても、候補に出て開けます。</li>
        </ul>
      </KaisoSection>

      <KaisoSection id="register" title="登録する">
        <KaisoImage src="/tools/kaiso/images/bookmark-menu.png" alt="バーの何もない所を右クリックしたメニュー。登録と設定の項目" caption="バーの何もない所の右クリック。上が登録、下が設定です。" />
        <KaisoSteps
          steps={[
            <>バーの何もない所を右クリックします（リボンの［ブックマーク］の［▼］からも同じことができます）。</>,
            <>「ブックマークを追加…」を選び、URL かフォルダ・ファイルのパスと名前を入れます。クリップボードに URL があれば、最初から入っています。</>,
            <>開いているブックは「今のブックを登録」で 1 回で登録できます（保存していないブックは登録できません）。</>,
          ]}
        />
        <ul className="list-disc space-y-2 pl-5">
          <li>「新しいフォルダ…」でフォルダを作り、「区切り線を入れる」で区切れます。</li>
          <li>項目の上で右クリックするとその後ろに、フォルダの上ならその中に入ります。</li>
          <li>名前を空にすると、バーにはアイコンだけが出ます。</li>
        </ul>
        <KaisoImage src="/tools/kaiso/images/bookmark-edit.png" alt="ブックマークの編集の画面。開く先・名前・入れる所・説明" caption="追加・編集の画面。開く先（URL かパス）と名前を入れて［保存］します。" />
      </KaisoSection>

      <KaisoSection id="arrange" title="並べ替える・直す・消す">
        <KaisoImage src="/tools/kaiso/images/bookmark-drag.png" alt="GitHub をドラッグして、仕事と資料の間にすき間が開いた所" caption="ドラッグすると、落とす所にすき間が開きます。" />
        <KaisoImage src="/tools/kaiso/images/bookmark-drag-folder.png" alt="ドラッグ中にフォルダ「資料」が開き、中に青い線が出た所" caption="フォルダの上で少し止まると開き、中へも入れられます。" />
        <KaisoImage src="/tools/kaiso/images/bookmark-item-menu.png" alt="項目を右クリックしたメニュー。編集・消すなど" caption="項目を右クリックすると、編集・消すなどができます。" />
        <ul className="list-disc space-y-2 pl-5">
          <li>項目をドラッグして並べ替えます。落とす所にすき間が開きます。</li>
          <li>フォルダの上で少し止まると中身が開き、その中へも落とせます。フォルダのまん中に落とすと、その中の一番後ろに入ります。</li>
          <li>バーの外で離すか Esc で、ドラッグをやめます。</li>
          <li>項目を右クリック →「編集…」で名前・URL・パス・入れる所・説明を直し、「消す」で消します（確かめてから消します）。</li>
        </ul>
      </KaisoSection>

      <KaisoSection id="icon" title="アイコン">
        <p>
          Web ページは、そのサイトのアイコン（ファビコン）を自動で取って表示します。取れないときは地球の絵になります。右クリック →「アイコンを取り直す」、バーの右クリック →「Web ページのアイコンをまとめて取る」でも取れます。
        </p>
        <KaisoNote title="アイコンを取りに行く先">
          アイコンは、そのサイトにだけ取りに行きます（ほかのサービスに URL を送りません）。フォルダとファイルには Windows と同じ絵が付きます。
        </KaisoNote>
      </KaisoSection>

      <KaisoSection id="export" title="書き出し・読み込み（ほかの PC へ移す）">
        <p>
          バーの右クリックかリボンの［▼］から、ブックマークをファイルに書き出し、ほかの PC で読み込めます。読み込むときは「足す」か「置き換える」を選びます。
          実行するファイル（.exe・.bat など）が入っているときは、一覧で確かめてから読み込みます。http・https 以外の URL は読み込みません。
        </p>
        <p className="text-sm text-gray-600">
          登録は %LOCALAPPDATA%\Kaiso\bookmarks.json に保存されます（書くたびに 1 つ前を .bak に残します）。
        </p>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
