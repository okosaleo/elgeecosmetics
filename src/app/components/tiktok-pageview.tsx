"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function TikTokPageView() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false; // initial view already sent by the base code
      return;
    }
    (window as any).ttq?.page();
  }, [pathname]);

  return null;
}