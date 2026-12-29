"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { META_PIXEL_ID, track } from "@/lib/pixel";
import { TEST_MODE_SCRIPT } from "@/lib/test-mode";

// Базовый код Meta Pixel. Подключается один раз в корневом layout,
// а PageView отправляется при каждом переходе между страницами.
export function MetaPixel() {
  const pathname = usePathname();

  // на страницах админки пиксель не загружается: там имена и телефоны покупателей
  const off = pathname.startsWith("/admin");

  useEffect(() => {
    if (!off) track("PageView");
  }, [off, pathname]);

  if (off) return null;

  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`if(!${TEST_MODE_SCRIPT}){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');}`}
      </Script>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          alt=""
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}
