import { createHash } from "crypto";

const ENDPOINT = "https://business-api.tiktok.com/open_api/v1.3/event/track/";

const sha256 = (v?: string | null) =>
  v ? createHash("sha256").update(v.trim().toLowerCase()).digest("hex") : undefined;

// Nigerian numbers like 0803... -> +234803...
function normalizePhone(phone?: string | null) {
  if (!phone) return undefined;
  const digits = phone.replace(/[^\d+]/g, "");
  if (digits.startsWith("+")) return digits;
  if (digits.startsWith("234")) return `+${digits}`;
  if (digits.startsWith("0")) return `+234${digits.slice(1)}`;
  return `+${digits}`;
}

type TikTokEventInput = {
  event: "Purchase" | "AddToCart" | "InitiateCheckout" | "ViewContent" | "CompleteRegistration";
  eventId: string;
  url: string;
  email?: string | null;
  phone?: string | null;
  ip?: string | null;
  userAgent?: string | null;
  ttclid?: string | null;
  ttp?: string | null;
  properties?: {
    value?: number;
    currency?: string;
    content_type?: string;
    contents?: { content_id: string; content_name?: string; quantity?: number; price?: number }[];
  };
};

export async function sendTikTokEvent(input: TikTokEventInput) {
  const pixelId = process.env.TIKTOK_PIXEL_ID;
  const token = process.env.TIKTOK_ACCESS_TOKEN;
  if (!pixelId || !token) return;

  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Access-Token": token,
      },
      body: JSON.stringify({
        event_source: "web",
        event_source_id: pixelId,
        data: [
          {
            event: input.event,
            event_time: Math.floor(Date.now() / 1000),
            event_id: input.eventId,
            user: {
              email: sha256(input.email),
              phone: sha256(normalizePhone(input.phone)),
              ip: input.ip ?? undefined,
              user_agent: input.userAgent ?? undefined,
              ttclid: input.ttclid ?? undefined,
              ttp: input.ttp ?? undefined,
            },
            properties: input.properties,
            page: { url: input.url },
          },
        ],
      }),
    });

    if (!res.ok) {
      console.error("TikTok Events API error:", res.status, await res.text());
    }
  } catch (error) {
    console.error("TikTok Events API failed:", error);
  }
}