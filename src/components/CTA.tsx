export default function CTA() {
  return (
    <section className="bg-blue-50 border border-blue-100 rounded-lg p-6 my-8">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">
        この技術で業務改善しませんか？
      </h3>
      <p className="text-sm text-gray-600 mb-4">
        Excel VBA・GAS・Webアプリで業務の自動化ツールを開発しています。
        「こんなことできる？」というご相談だけでもお気軽にどうぞ。
      </p>
      <a
        href="https://www.softex-celware.com/?utm_source=tech_blog&utm_medium=article_cta&utm_campaign=consult"
        data-cta="article_consult"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-sm text-white bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded transition-colors"
      >
        無料相談はこちら &rarr;
      </a>
    </section>
  );
}
