// 依頼を考えている方向けの入口ページ（/services）のデータ。
// 料金・期間・実績の数字は公式サイト（www.softex-celware.com）の記載に合わせる。

export const CONTACT_URL = "https://www.softex-celware.com/contact-3";
export const FLOW_URL = "https://www.softex-celware.com/取引の流れ";

export function contactHref(campaign: string, medium = "service_page"): string {
  return `${CONTACT_URL}?utm_source=tech_blog&utm_medium=${medium}&utm_campaign=${campaign}`;
}

export type ServiceFaq = { q: string; a: string };

export type Service = {
  slug: string;
  name: string; // カードや一覧での名前
  title: string; // ページの h1・title
  description: string; // meta description
  lead: string[]; // 冒頭の3文程度。結論を先に書く
  troubles: string[]; // こんな困りごとに
  canDo: { title: string; body: string }[];
  fit: string; // この道具が合う場面
  notFit: string; // 別の道具を勧める場面
  caseSlugs: string[];
  articlePaths: string[]; // "category/slug"
  articleCategories: { label: string; href: string }[];
  faq: ServiceFaq[];
};

export const commonPrice = [
  { label: "小さな自動化・部分的な改善", price: "5万円〜" },
  { label: "今あるツールの改修・引き継ぎ", price: "10万円〜" },
  { label: "業務ツール一式の開発", price: "数十万円〜（規模により100万円程度まで）" },
];

export const commonPeriod =
  "期間は内容によりますが、小さなものなら数日〜、大きなものは数週間〜が目安です。";

export const steps = [
  {
    title: "無料相談（1時間ほど）",
    body: "困っている作業、今お使いのファイルやシステム、こうなったら理想、の3つをお聞きします。オンラインのほか、メッセージのやり取りだけでも対応します。",
  },
  {
    title: "内容の整理とお見積り",
    body: "何をどこまで自動化するかを整理し、画面のイメージと費用・納期の目安をお出しします。ご予算が決まっていれば、その範囲でできることをご提案します。",
  },
  {
    title: "開発",
    body: "合意した内容で作ります。途中で確認したいことがあれば、こちらからご連絡します。",
  },
  {
    title: "動作の確認",
    body: "実際の業務で使っていただき、「思っていたのと違う」「ここも直したい」という点を出していただきます。",
  },
  {
    title: "納品とその後のフォロー",
    body: "使い方をご説明してお渡しします。軽い調整や、追加の自動化のご相談にも対応します。",
  },
];

export const services: Service[] = [
  {
    slug: "excel-vba",
    name: "Excel VBA・マクロ",
    title: "Excel VBA・マクロの開発・改修のご依頼",
    description:
      "今お使いのExcelを活かして、転記・集計・帳票作成・シフト作成などを自動化します。前任者が作ったマクロの修正や引き継ぎにも対応。費用は5万円〜、ご相談とお見積りは無料です。",
    lead: [
      "今お使いのExcelを作り直さずに、転記・集計・帳票作成などの手作業をボタン1つで終わる形にします。",
      "前任者が作って中身が分からなくなったマクロの修正や、機能の追加にも対応します。",
      "Excelでの業務ツール開発は、これまでのご依頼の中で最も多い分野です。",
    ],
    troubles: [
      "毎月の集計に何日もかかっている",
      "複数のファイルから同じ内容を何度も転記している",
      "見積書・報告書を1枚ずつ手で作っている",
      "シフト表の作成と勤務時間の集計が大変",
      "作った人がいなくなり、マクロが動かなくなった",
    ],
    canDo: [
      { title: "入力画面と入力チェック", body: "入力漏れや形式の誤りをその場で知らせ、決まった形でデータをためます。" },
      { title: "集計・分析", body: "CSVや複数のブックを取り込み、日・週・月ごとの集計表をまとめて作ります。" },
      { title: "帳票・PDFの作成", body: "見積書・報告書・ラベルなどを、データから一括で作ってPDFに出します。" },
      { title: "シフト・予定の作成", body: "30分単位の配置、配置人数の確認、労働時間の集計などに対応します。" },
      { title: "既存マクロの改修・引き継ぎ", body: "中身を読み解いて、不具合の修正、機能追加、説明資料の作成を行います。" },
      { title: "Officeアドイン", body: "ブックを問わず使いたい機能は、リボンに常駐するアドインとして作ることもできます。" },
    ],
    fit: "使う人が社内の数人で、今もExcelで仕事をしている場合に向いています。新しいツールを覚えてもらう必要がありません。",
    notFit: "複数の拠点やスマホから同時に入力したい場合は、GoogleスプレッドシートやWebアプリのほうが向いていることがあります。ご相談の中でどちらが合うかをお伝えします。",
    caseSlugs: [
      "dental-estimate-excel",
      "csv-medical-report-excel",
      "restaurant-shift-excel",
      "nursery-shift-excel",
      "sewer-survey-drawing-excel",
      "vsto-hierarchical-form",
    ],
    articlePaths: [
      "vba/msg-input-check",
      "vba/named-range-formula-summary",
      "vba/deferred-sheet-writeback",
      "vba/selectfile",
      "codex/excel-vba-ai-readable-export",
    ],
    articleCategories: [
      { label: "Excel VBA の記事", href: "/articles/vba" },
      { label: "VBA 汎用プロシージャ一覧", href: "/vba-parts" },
      { label: "Officeアドイン（VSTO）の記事", href: "/articles/vsto" },
    ],
    faq: [
      { q: "今使っているExcelのまま自動化できますか？", a: "多くの場合できます。今のファイルの形をなるべく変えずに、手作業の部分だけを自動化する進め方が基本です。" },
      { q: "他の人が作ったマクロを直してもらえますか？", a: "対応します。改修・保守のご依頼は、これまでのご依頼の中でも特に多い分野です。まず中身を確認し、直せる範囲と費用をお伝えします。" },
      { q: "Macでも使えますか？", a: "Windows版のExcelを前提に作ります。Macで使う必要がある場合は、使える機能が変わるため、ご相談の段階でお知らせください。" },
    ],
  },
  {
    slug: "gas",
    name: "Googleスプレッドシート・GAS",
    title: "Googleスプレッドシート・GASでの業務アプリ開発のご依頼",
    description:
      "Googleスプレッドシートを使った入力管理・集計・メール送信、スマホから使えるGAS Webアプリを作ります。複数人・複数拠点で使う業務に向いています。ご相談とお見積りは無料です。",
    lead: [
      "Googleスプレッドシートを土台に、複数人で同時に使える入力管理・集計・通知の仕組みを作ります。",
      "Google Apps Script（GAS）を使うと、スマホから入力できる画面や、写真付きの報告書をPDFにする仕組みも作れます。",
      "Googleアカウントがあれば始められ、サーバーの費用がかからない構成にできます。",
    ],
    troubles: [
      "現場からの報告を、紙や電話で受けて手で入力し直している",
      "スプレッドシートの入力ルールが人によってばらばら",
      "決まった時間に集計して、メールで知らせたい",
      "お客様用の画面と管理者用の画面を分けたい",
      "CSVの取り込み・書き出しで文字化けする",
    ],
    canDo: [
      { title: "スマホから使える入力画面", body: "GAS Webアプリで、現場からそのまま入力・写真送信ができる画面を作ります。" },
      { title: "写真付き報告書・PDF", body: "入力内容と写真から報告書を作り、PDFにしてDriveに保存します。" },
      { title: "権限の分け方", body: "閲覧だけの人、入力する人、管理者で、見える画面とできる操作を分けます。" },
      { title: "定時の集計と通知", body: "決まった時刻に集計し、メールなどで担当者へ知らせます。" },
      { title: "CSVの入出力", body: "他のシステムとShift_JISのCSVでやり取りする部分も、文字化けせずに扱います。" },
    ],
    fit: "複数の人や拠点から入力したい場合、スマホから使いたい場合、Google Workspaceをすでに使っている場合に向いています。",
    notFit: "大量のデータを高速に処理したい場合や、細かな画面の作り込みが必要な場合は、ExcelやWebアプリのほうが向いていることがあります。",
    caseSlugs: ["gas-photo-report-webapp"],
    articlePaths: [
      "gas/image-function-photo-pdf-report",
      "gas/gas-url-key-role-separation",
      "gas/gas-webapp-admin-menu-permission-separation",
      "gas/gas-shift-jis-csv-import-file-reader",
      "gas/date-prefix-daily-sequence-id",
    ],
    articleCategories: [{ label: "GAS の記事", href: "/articles/gas" }],
    faq: [
      { q: "Googleの有料プランは必要ですか？", a: "無料のGoogleアカウントでも作れる内容が多いです。使う人数や必要な機能によっては、Google Workspaceをお勧めすることがあります。" },
      { q: "スマホから入力できますか？", a: "できます。GAS Webアプリで、スマホの画面に合わせた入力画面を作ります。" },
      { q: "今のExcelをスプレッドシートに移せますか？", a: "移せます。ただしExcelのマクロはそのままでは動かないため、必要な処理をGASで作り直します。" },
    ],
  },
  {
    slug: "web-app",
    name: "Webアプリ",
    title: "業務用Webアプリ・管理画面の開発のご依頼",
    description:
      "ブラウザで使える業務アプリ、予約・記録・集計アプリ、簡易な管理画面を、必要な範囲で作ります。Next.jsやスプレッドシートとの連携にも対応。ご相談とお見積りは無料です。",
    lead: [
      "ブラウザで使える業務アプリや管理画面を、必要な範囲に絞って作ります。",
      "予約の受付、作業の記録、集計結果の表示など、Excelやスプレッドシートでは使いにくくなってきた業務が対象です。",
      "データの置き場所は、Googleスプレッドシートからデータベースまで、ご予算と規模に合わせて選びます。",
    ],
    troubles: [
      "Excelのファイルが重くなり、同時に開けない",
      "お客様に予約や申し込みをWebでしてもらいたい",
      "スマホでもパソコンでも同じ画面を使いたい",
      "社外の人にも一部だけ見せたい",
    ],
    canDo: [
      { title: "予約・申し込みの受付", body: "空き枠の表示から予約の受付、管理者側の確認画面までを作ります。" },
      { title: "記録・集計アプリ", body: "日々の記録を入力し、その場で集計やグラフを確認できるアプリを作ります。" },
      { title: "管理画面", body: "設定値の変更やデータの修正を、管理者だけができる画面にまとめます。" },
      { title: "スマホ対応", body: "表をスマホではカード表示にするなど、画面の大きさに合わせて見やすくします。" },
      { title: "帳票の出力", body: "画面の内容から、ExcelファイルやA4のPDFを出力します。" },
    ],
    fit: "社外の人も使う場合、利用者が多い場合、スマホとパソコンの両方で使いたい場合に向いています。",
    notFit: "使う人が数人で、今のExcelで足りている場合は、Excelの自動化のほうが早く安く済むことがあります。",
    caseSlugs: ["rakulog-task", "development-brief-maker", "nonogram-solver", "kochsprint"],
    articlePaths: [
      "nextjs/nextjs-gas-spreadsheet-booking-app",
      "nextjs/weekly-booking-grid-30-minute-slots",
      "vanillajs/responsive-table-to-cards",
      "vanillajs/client-report-excel-sheets-a4-pdf",
      "nextjs/hmac-cookie-admin-auth",
    ],
    articleCategories: [
      { label: "Next.js の記事", href: "/articles/nextjs" },
      { label: "JavaScript の記事", href: "/articles/vanillajs" },
    ],
    faq: [
      { q: "サーバーの費用はかかりますか？", a: "規模によります。小さな業務アプリなら、無料枠のあるサービスやGoogleスプレッドシートを使い、月々の費用をほぼかけない構成にもできます。" },
      { q: "公開後の保守はお願いできますか？", a: "対応します。不具合の修正や、使ってみて出てきた追加のご要望にも対応します。" },
    ],
  },
  {
    slug: "desktop-app",
    name: "デスクトップアプリ",
    title: "Windows向けデスクトップアプリ・業務ツール開発のご依頼",
    description:
      "Windowsで動く業務ツール、ファイルの一括処理、インターネットにつながない環境で使うアプリを作ります。Electron・WPF・Python・PowerShellから合うものを選びます。ご相談とお見積りは無料です。",
    lead: [
      "Windowsのパソコンで動く業務ツールを作ります。インターネットにつながない環境や、手元のファイルを大量に処理する作業に向いています。",
      "ファイル名の一括変更、PDFの分割、データの変換といった、毎日の細かな作業の自動化から対応します。",
      "画面のある本格的なアプリが必要な場合は、ElectronやWPFで作ります。",
    ],
    troubles: [
      "大量のファイルを1つずつ開いて処理している",
      "社内の決まりで、データを外のサービスに置けない",
      "Excelでは動作が重く、専用のアプリにしたい",
      "決まった時刻に、パソコンで自動で処理を動かしたい",
    ],
    canDo: [
      { title: "業務用のデスクトップアプリ", body: "請求書の作成やデータの管理など、画面のある業務アプリをWindows向けに作ります。" },
      { title: "ファイルの一括処理", body: "PDFの分割、ファイル名の変更、形式の変換などを、まとめて自動で行います。" },
      { title: "手元で完結するデータ管理", body: "データをパソコンの中に保存し、外のサービスを使わずに管理します。" },
      { title: "配布しやすい形", body: "インストールしやすいEXEにまとめ、設定のバックアップ機能なども付けます。" },
    ],
    fit: "データを社外に出せない場合、オフラインで使う場合、ファイルを大量に処理する場合に向いています。",
    notFit: "複数の人がそれぞれの場所から同じデータを使う場合は、Webアプリやスプレッドシートのほうが向いています。",
    caseSlugs: ["business-invoice-desktop-app", "anonymous-business-desktop-app", "nandemo-shortcut"],
    articlePaths: [
      "python-windows/scanned-pdf-split-no-library",
      "electron/sqljs-bulk-insert",
      "python-windows/tkinter-json-config-backup",
      "powershell/bat-ps1-encoding-line-ending",
    ],
    articleCategories: [
      { label: "Electron の記事", href: "/articles/electron" },
      { label: "WPF の記事", href: "/articles/wpf" },
      { label: "Python（Windows）の記事", href: "/articles/python-windows" },
      { label: "PowerShell の記事", href: "/articles/powershell" },
    ],
    faq: [
      { q: "Macでも使えますか？", a: "基本はWindows向けです。Macでも使う必要がある場合は、作り方を変えるためご相談の段階でお知らせください。" },
      { q: "社内の複数のパソコンに入れられますか？", a: "できます。配布用のファイルにまとめ、入れ方の手順もお渡しします。" },
    ],
  },
  {
    slug: "chrome-extension",
    name: "Chrome拡張機能",
    title: "業務用Chrome拡張機能の開発のご依頼",
    description:
      "ブラウザで行う定型の入力・転記・確認作業を、自社向けのChrome拡張機能で楽にします。送信など大事な操作は人が確認する設計にします。ご相談とお見積りは無料です。",
    lead: [
      "毎日ブラウザで行っている入力・転記・確認の作業を、自社で使うChrome拡張機能で楽にします。",
      "入力の下準備は拡張機能が行い、送信など大事な操作は人が確認してから行う設計を基本にします。",
      "使うサイトの利用規約の範囲で、ご自身のアカウントのデータを扱う用途に限って作ります。",
    ],
    troubles: [
      "Webの管理画面へ、Excelの内容を1件ずつ手で入力している",
      "同じ定型文や情報を、毎回コピーして貼り付けている",
      "ブラウザで見ているデータを、日ごとに記録して残したい",
      "社内の数人で同じ便利機能を使いたい",
    ],
    canDo: [
      { title: "入力の補助", body: "決まった項目への入力や定型文の挿入を、ボタン1つで行えるようにします。" },
      { title: "データの記録と書き出し", body: "ブラウザ内にデータをため、CSVで取り込み・書き出しができるようにします。" },
      { title: "通知・リマインダー", body: "月次の作業など、忘れやすい作業をブラウザから知らせます。" },
      { title: "社内での配布と保守", body: "設定のバックアップ、不具合報告の受付など、数人で使い続けるための仕組みも作ります。" },
    ],
    fit: "作業がブラウザの中で完結していて、毎日同じ操作を繰り返している場合に向いています。",
    notFit: "サイトの利用規約で自動操作が禁止されている場合や、他人のデータを集める用途はお受けしません。",
    caseSlugs: [],
    articlePaths: [
      "vanillajs/human-confirmed-form-automation",
      "vanillajs/chrome-extension-csv-import-export",
      "vanillajs/chrome-extension-indexeddb-daily-records",
      "vanillajs/chrome-extension-full-data-backup-restore",
      "vanillajs/chrome-extension-monthly-reminders",
    ],
    articleCategories: [{ label: "JavaScript・Chrome拡張の記事", href: "/articles/vanillajs" }],
    faq: [
      { q: "Chromeウェブストアに公開する必要はありますか？", a: "社内の数人で使う場合は、公開せずに配布する方法もあります。使う人数と管理のしやすさで選びます。" },
      { q: "どんなサイトでも自動化できますか？", a: "できません。利用規約で自動操作が禁止されているサイトや、ログインの仕組みを回避する用途はお受けしていません。" },
    ],
  },
  {
    slug: "ai-consulting",
    name: "AI活用・業務改善の相談",
    title: "業務へのAI活用・業務改善のご相談",
    description:
      "どの作業をAIに任せ、どこを人が確認するかの整理から、ChatGPTやClaudeを業務で使うルール作り、AIを使った開発の進め方までご相談に応じます。ご相談は無料です。",
    lead: [
      "「AIを使いたいが、どの作業に使えばよいか分からない」という段階からご相談に応じます。",
      "今の作業を見ながら、AIに任せる部分、人が確認する部分、Excelや業務アプリで自動化したほうがよい部分を分けて整理します。",
      "日々の開発でAIを使っている経験をもとに、無理なく続けられる使い方をお伝えします。",
    ],
    troubles: [
      "AIを使ってみたいが、何から始めればよいか分からない",
      "社員がそれぞれ自己流で使っていて、ルールがない",
      "AIに任せた結果を、どう確認すればよいか分からない",
      "自社でもAIを使って、小さなツールを作れるようになりたい",
    ],
    canDo: [
      { title: "業務の整理と使いどころの提案", body: "今の作業の流れを整理し、AI・自動化・人の確認をどこに置くかを提案します。" },
      { title: "社内ルールの作成", body: "AIに渡してよい情報、結果の確認のしかたなど、使うときの決まりを一緒に作ります。" },
      { title: "AIを使った開発の進め方", body: "AIに作業を頼むときの指示の書き方や、確認の手順をお伝えします。" },
      { title: "自動化ツールとの組み合わせ", body: "AIだけで足りない部分は、Excel・GAS・Webアプリでの自動化と組み合わせます。" },
    ],
    fit: "「まず何から手を付けるか」を決めたい段階や、すでに使っているAIの使い方を見直したい場合に向いています。",
    notFit: "作りたいものが決まっている場合は、Excel・GAS・Webアプリなどの開発のご依頼として直接ご相談ください。",
    caseSlugs: [],
    articlePaths: [
      "codex/excel-vba-ai-readable-export",
      "codex/agents-operational-rules",
      "codex/claude-code-skill-project-rules",
      "codex/work-start-confirmation-rule",
      "codex/publication-risk-checklist",
    ],
    articleCategories: [
      { label: "AI活用・Codex の記事", href: "/articles/codex" },
      { label: "設計の考え方の記事", href: "/articles/design-philosophy" },
    ],
    faq: [
      { q: "AIに詳しくなくても相談できますか？", a: "できます。専門用語を使わずに、今の作業のどこが楽になるかからお話しします。" },
      { q: "会社のデータをAIに渡しても大丈夫ですか？", a: "使うサービスと設定によって変わります。渡してよい情報と渡さない情報の線引きを、一緒に決めるところから始めます。" },
    ],
  },
];

export function getAllServices(): Service[] {
  return services;
}

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}
