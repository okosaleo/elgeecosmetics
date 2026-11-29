import { prisma } from "@/lib/prisma";
import { sendTikTokEvent } from "./tik-tok-events";

export async function sendTikTokPurchase(orderNumber: string) {
  try {
    const order = await prisma.order.findUnique({
      where: { orderNumber },
      include: { user: true, address: true, items: true },
    });
    if (!order) return;

    await sendTikTokEvent({
      event: "Purchase",
      eventId: order.orderNumber, // same ID the browser pixel uses
      url: `https://www.elgeecosmetics.com/order/${order.orderNumber}/confirmation`,
      email: order.user.email,
      phone: order.address?.phone,
      ip: order.ip,
      userAgent: order.userAgent,
      ttclid: order.ttclid,
      ttp: order.ttp,
      properties: {
        value: order.total / 100,
        currency: "NGN",
        content_type: "product",
        contents: order.items.map((i) => ({
          content_id: i.sku ?? i.productId,
          content_name: i.name,
          quantity: i.quantity,
          price: i.unitPrice / 100,
        })),
      },
    });
  } catch (error) {
    console.error("sendTikTokPurchase failed:", error);
  }
}