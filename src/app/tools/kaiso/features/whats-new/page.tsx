import type { Metadata } from "next";
import { KaisoGuidePage, KaisoImage, KaisoNote, KaisoSection, KaisoSteps } from "@/components/KaisoToolNav";

export const metadata: Metadata = {
  title: "更新情報と新しい機能の案内",
  description:
    "階層化フォームを新しい版にしたあとに出る「更新情報」の知らせと、新しく増えたリボンのボタンを順に指して教える案内の使い方です。リボン「ヘルプ」の［更新情報］ボタンで、いつでももう一度見られます。",
};

export default function KaisoWhatsNewPage() {
  return (
    <KaisoGuidePage
      eyebrow="What's New"
      title="更新情報と新しい機能の案内"
      lead={
        <p>
          新しい版にしたあと、最初に Excel を開くと、右下に「何が増えたか」の知らせが出ます。
          ［見る］を押すと、新しく増えたリボンのボタンを 1 つずつ指して、何ができるようになったかを教えます。
          あとから見たいときは、リボンの「ヘルプ」にある［更新情報］ボタンで、いつでももう一度出せます。
        </p>
      }
    >
      <KaisoSection id="notice" title="更新のあとに出る知らせ">
        <KaisoImage
          src="/tools/kaiso/images/whatsnew-notice.png"
          alt="右下に出る更新情報の知らせ。上に「新しい機能が 3 個あります。案内を見ますか？」と［見る］［あとで］、下に増えたことの一覧と「使い方を見る」"
          caption="新しい版で初めて Excel を開いたときに、右下に出る知らせ（試しの版で撮った写真です）。"
        />
        <ul className="list-disc space-y-2 pl-5">
          <li>知らせは画面の右下に出ます。出ても、Excel の操作はそのまま続けられます（入力中のセルから離れません）。</li>
          <li>新しいボタンがあるときは、上に「新しい機能が N 個あります。案内を見ますか？」と出ます。</li>
          <li>［見る］を押すと、知らせが閉じて<a href="#tour" className="text-blue-700 hover:underline">新しい機能の案内</a>が始まります。</li>
          <li>［あとで］を押すと、上の欄だけが閉じます。下の一覧はそのまま読めます。</li>
          <li>増えたことごとに「使い方を見る」があり、その機能の使い方のページを開けます。「更新内容のページを見る」で、その版の更新内容のページを開けます。</li>
          <li>［閉じる］で知らせを閉じます。同じ版の知らせは、次に開いたときにはもう出ません。</li>
        </ul>
      </KaisoSection>

      <KaisoSection id="tour" title="新しい機能の案内">
        <KaisoImage
          src="/tools/kaiso/images/whatsnew-tour.png"
          alt="画面が暗くなり、リボンの［リボンエディター］ボタンだけが青い枠で明るく出ている。下に説明のカードと「2／2」、［やめる］［戻る］［終わる］"
          caption="新しいボタンだけが明るく出て、青い枠で囲まれます。下のカードに、何が変わったかが出ます。"
        />
        <KaisoSteps
          steps={[
            <>画面が少し暗くなり、新しく増えたリボンのボタンだけが明るく出て、青い枠で囲まれます。</>,
            <>ボタンを指すカードに、「リボンの［…］」と、何ができるようになったかの説明が出ます。</>,
            <>カードの「1／3」のような数字で、何個目かが分かります。［次へ］で次のボタンへ、［戻る］で前のボタンへ動きます。</>,
            <>最後のボタンでは［次へ］が［終わる］になります。途中でやめたいときは［やめる］を押します。</>,
          ]}
        />
        <ul className="list-disc space-y-2 pl-5">
          <li>暗い画面の上からでも、Excel はそのまま使えます。案内を出したまま、指されたボタンを押して試せます。</li>
          <li>案内はブックに何も書き込みません。</li>
          <li>メニューの中にあるボタンのときは、そのメニューの［▼］のボタンを囲みます。</li>
        </ul>
      </KaisoSection>

      <KaisoSection id="narrow" title="窓が狭いとき">
        <KaisoImage
          src="/tools/kaiso/images/whatsnew-group.png"
          alt="窓が狭く、ヘルプのグループが 1 つのボタンにまとまっている。案内はその［ヘルプ▼］を青い枠で囲み、カードに説明が出ている"
          caption="グループが 1 つのボタンにまとまっているときは、そのボタンを囲みます。"
        />
        <p>
          Excel の窓が狭いと、リボンのグループが 1 つのボタン（たとえば［ヘルプ▼］）にまとまります。
          そのときは、まとまったボタンを囲み、カードに「窓が狭いので、「ヘルプ」グループが 1 つのボタンにまとまっています。押すと中に出ます」と出ます。
          押すと中のボタンが出るので、そこから新しいボタンを探せます。
        </p>
      </KaisoSection>

      <KaisoSection id="not-found" title="ボタンが見つからないとき">
        <KaisoImage
          src="/tools/kaiso/images/whatsnew-notfound.png"
          alt="画面は暗くならず、上のまん中にカードが出て、どのタブ・どのグループの、どの絵のボタンかが書かれている"
          caption="ボタンが画面に見つからないときは、上のまん中にカードだけが出ます。"
        />
        <p>
          リボンをたたんでいるときなど、ボタンが画面に見つからないときは、画面を暗くしません。
          上のまん中にカードが出て、どのタブ・どのグループにあるボタンかと、ボタンの絵が出ます。
          「この絵のボタンです（リボンをたたんでいるときや、窓が狭いときは、広げると出ます）」とあるとおり、リボンを広げると見つかります。
        </p>
      </KaisoSection>

      <KaisoSection id="button" title="［更新情報］ボタンでもう一度見る">
        <KaisoImage
          src="/tools/kaiso/images/whatsnew-button.png"
          alt="リボンの「ヘルプ」グループで、［ご意見・ご要望］の下にある［更新情報］ボタンを、案内が青い枠で囲んでいる"
          caption="「ヘルプ」グループの［ご意見・ご要望］の下にある［更新情報］。"
        />
        <ul className="list-disc space-y-2 pl-5">
          <li>リボンの「階層化」タブ →「ヘルプ」→［更新情報］を押すと、知らせがもう一度出ます。</li>
          <li>知らせの［見る］から、新しい機能の案内も、もう一度始められます。</li>
          <li>閉じたあとでも、［あとで］を押したあとでも、何回でも見られます。</li>
        </ul>
        <KaisoNote title="VSTO 版と Excel-DNA 版">
          知らせも案内も、VSTO 版と Excel-DNA 版で同じように動きます。Excel-DNA 版では、タブの名前が「階層化 DNA」になります。
        </KaisoNote>
      </KaisoSection>
    </KaisoGuidePage>
  );
}
