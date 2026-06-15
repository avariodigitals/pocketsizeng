"use client";

import { useEffect } from "react";
import { getSettings } from "@/lib/settingsData";

export default function FaviconManager() {
  useEffect(() => {
    const apply = () => {
      const favicon = getSettings().header.favicon;
      let link = document.querySelector<HTMLLinkElement>("link[rel*='icon']");
      if (favicon) {
        if (!link) {
          link = document.createElement("link");
          link.rel = "icon";
          document.head.appendChild(link);
        }
        link.type = "image/x-icon";
        link.href = favicon;
      } else if (link) {
        link.remove();
      }
    };
    apply();
    const timer = setInterval(apply, 3000);
    return () => clearInterval(timer);
  }, []);

  return null;
}
