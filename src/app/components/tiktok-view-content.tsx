"use client";

import { useEffect } from "react";
import { trackViewContent } from "@/lib/tiktok-client";

export function TikTokViewContent({
  id,
  name,
  price,
  brand,
}: {
  id: string;
  name: string;
  price: number; // kobo
  brand?: string | null;
}) {
  useEffect(() => {
    trackViewContent({ id, name, price, brand });
  }, [id, name, price, brand]);

  return null;
}