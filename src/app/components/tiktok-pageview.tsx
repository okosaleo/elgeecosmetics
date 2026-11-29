"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function TikTokPageView() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    const ttclid = new URLSearchParams(window.location.search).get("ttclid");
    if (ttclid) {
      document.cookie = `ttclid=${encodeURIComponent(ttclid)}; max-age=${60 * 60 * 24 * 90}; path=/; SameSite=Lax; Secure`;
    }

    if (first.current) {
      first.current = false;
      return;
    }
    (window as any).ttq?.page();
  }, [pathname]);

  return null;
}