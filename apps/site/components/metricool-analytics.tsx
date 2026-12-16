"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

const METRICOOL_HASH = "bc046c59624b77b93efeec6fe01eb4d8";

export function metricoolEnabled() {
  return (
    typeof window !== "undefined" && window.location.hostname === "irtc.com.br"
  );
}

export function MetricoolAnalytics() {
  const pathname = usePathname();
  const [ready, setReady] = useState(false);
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (!ready || !pathname || lastPath.current === pathname) return;
    lastPath.current = pathname;

    // Metricool reads the full URL and referrer itself; do not send query strings or fragments.
    if (
      window.location.search ||
      window.location.hash ||
      /[?#]/.test(document.referrer)
    ) {
      return;
    }

    const { beTracker } = window as Window & {
      beTracker?: { t: (options: { hash: string }) => void };
    };
    beTracker?.t({ hash: METRICOOL_HASH });
  }, [pathname, ready]);

  return (
    <Script
      src="https://tracker.metricool.com/resources/be.js"
      strategy="afterInteractive"
      onReady={() => setReady(true)}
    />
  );
}
