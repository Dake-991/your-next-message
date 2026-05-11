import { useEffect } from "react";
import { GA_MEASUREMENT_ID, YANDEX_METRIKA_ID } from "@/lib/analytics";

export function AnalyticsScripts() {
  useEffect(() => {
    if (YANDEX_METRIKA_ID && !document.getElementById("ym-script")) {
      const s = document.createElement("script");
      s.id = "ym-script";
      s.innerHTML = `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");
ym(${YANDEX_METRIKA_ID},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true});`;
      document.head.appendChild(s);
    }
    if (GA_MEASUREMENT_ID && !document.getElementById("ga-script")) {
      const s1 = document.createElement("script");
      s1.id = "ga-script";
      s1.async = true;
      s1.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      document.head.appendChild(s1);
      const s2 = document.createElement("script");
      s2.innerHTML = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());gtag('config','${GA_MEASUREMENT_ID}');`;
      document.head.appendChild(s2);
    }
  }, []);
  return null;
}
