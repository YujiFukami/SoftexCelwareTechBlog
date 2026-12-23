import Script from "next/script";
import { GA_MEASUREMENT_ID } from "@/lib/seo";

// Google アナリティクス（GA4）の読み込み。
// 測定 ID が空のときは何も出さない。
// data-cta 属性の付いたリンクが押されたら、cta_click イベントを送る。
export default function GoogleAnalytics() {
  if (!GA_MEASUREMENT_ID) return null;
  const id = JSON.stringify(GA_MEASUREMENT_ID);
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('js', new Date());
gtag('config', ${id});
document.addEventListener('click', function (e) {
  var a = e.target && e.target.closest ? e.target.closest('a[data-cta]') : null;
  if (!a) return;
  gtag('event', 'cta_click', {
    cta_name: a.getAttribute('data-cta'),
    link_url: a.href,
    page_path: location.pathname
  });
});
`}
      </Script>
    </>
  );
}
