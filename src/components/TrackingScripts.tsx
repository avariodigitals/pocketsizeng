"use client";

import { useEffect } from "react";
import { getSettings } from "@/lib/settingsData";

export default function TrackingScripts() {
  useEffect(() => {
    const settings = getSettings().integrations;

    // Google Analytics 4
    if (settings.googleAnalyticsId) {
      if (!document.getElementById("ga4-script")) {
        const s = document.createElement("script");
        s.id = "ga4-script";
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtag/js?id=${settings.googleAnalyticsId}`;
        document.head.appendChild(s);

        const inline = document.createElement("script");
        inline.id = "ga4-inline";
        inline.innerHTML = `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${settings.googleAnalyticsId}');
        `;
        document.head.appendChild(inline);
      }
    }

    // Microsoft Clarity
    if (settings.microsoftClarityId) {
      if (!document.getElementById("clarity-script")) {
        const s = document.createElement("script");
        s.id = "clarity-script";
        s.innerHTML = `
          (function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "${settings.microsoftClarityId}");
        `;
        document.head.appendChild(s);
      }
    }

    // Meta Pixel (Facebook)
    if (settings.metaPixelId) {
      if (!document.getElementById("meta-pixel")) {
        const s = document.createElement("script");
        s.id = "meta-pixel";
        s.innerHTML = `
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${settings.metaPixelId}');
          fbq('track', 'PageView');
        `;
        document.head.appendChild(s);
      }
    }

    // LinkedIn Insight Tag
    if (settings.linkedInInsightId) {
      if (!document.getElementById("linkedin-insight")) {
        const s = document.createElement("script");
        s.id = "linkedin-insight";
        s.innerHTML = `
          _linkedin_partner_id = "${settings.linkedInInsightId}";
          window._linkedin_data_partner_ids = window._linkedin_data_partner_ids || [];
          window._linkedin_data_partner_ids.push(_linkedin_partner_id);
          (function(l) {
            if(!l){window.lintrk = function(a,b){window.lintrk.q.push([a,b])}; window.lintrk.q=[]}
            var s = document.getElementsByTagName("script")[0];
            var b = document.createElement("script");
            b.type = "text/javascript"; b.async = true;
            b.src = "https://snap.licdn.com/li.lms-analytics/insight.min.js";
            s.parentNode.insertBefore(b, s);
          })(window.lintrk);
        `;
        document.head.appendChild(s);
      }
    }

    // TikTok Pixel
    if (settings.tikTokPixelId) {
      if (!document.getElementById("tiktok-pixel")) {
        const s = document.createElement("script");
        s.id = "tiktok-pixel";
        s.innerHTML = `
          !function(w,d,t){
            var ttq = w.ttq || (w.ttq = []);
            ttq.methods = ["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie"];
            ttq.setAndDefer = function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};
            for(var i=0;i<ttq.methods.length;i++) ttq.setAndDefer(ttq,ttq.methods[i]);
            ttq.load = function(e,n){var i="https://analytics.tiktok.com/i18n/pixel/events.js";ttq._i = ttq._i || {};ttq._i[e] = [];ttq._i[e]._u = n;var t = document.createElement("script");t.type = "text/javascript";t.async = !0;t.src = i + "?sdkid=" + e + "&lib=" + t;ttq._i[e]._t = 1;var o = document.getElementsByTagName("script")[0];o.parentNode.insertBefore(t,o);};
            ttq.load('${settings.tikTokPixelId}');
            ttq.page();
          }(window, document, 'ttq');
        `;
        document.head.appendChild(s);
      }
    }

    // Hotjar
    if (settings.hotjarSiteId) {
      if (!document.getElementById("hotjar-script")) {
        const s = document.createElement("script");
        s.id = "hotjar-script";
        s.innerHTML = `
          (function(h,o,t,j,a,r){
            h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
            h._hjSettings={hjid:${settings.hotjarSiteId},hjsv:6};
            a=o.getElementsByTagName('head')[0];
            r=o.createElement('script');r.async=1;
            r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
            a.appendChild(r);
          })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
        `;
        document.head.appendChild(s);
      }
    }

    // Google Search Console meta tag
    if (settings.searchConsoleMeta) {
      if (!document.querySelector('meta[name="google-site-verification"]')) {
        const match = settings.searchConsoleMeta.match(/content="([^"]+)"/);
        if (match) {
          const meta = document.createElement("meta");
          meta.name = "google-site-verification";
          meta.content = match[1];
          document.head.appendChild(meta);
        }
      }
    }
  }, []);

  return null;
}
