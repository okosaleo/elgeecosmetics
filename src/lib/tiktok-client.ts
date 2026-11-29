type Item = {
  id: string;
  name: string;
  price: number; // kobo
  quantity?: number;
  brand?: string | null;
};

function track(event: string, params: Record<string, unknown>) {
  if (typeof window === "undefined") return;
  (window as any).ttq?.track(event, params, { event_id: crypto.randomUUID() });
}

function contents(items: Item[]) {
  return items.map((i) => ({
    content_id: i.id,
    content_type: "product",
    content_name: i.name,
    price: i.price / 100,
    quantity: i.quantity ?? 1,
    ...(i.brand ? { brand: i.brand } : {}),
  }));
}

function value(items: Item[]) {
  return items.reduce((sum, i) => sum + (i.price * (i.quantity ?? 1)) / 100, 0);
}

export function trackViewContent(item: Item) {
  track("ViewContent", { contents: contents([item]), value: value([item]), currency: "NGN" });
}

export function trackAddToCart(item: Item) {
  track("AddToCart", { contents: contents([item]), value: value([item]), currency: "NGN" });
}

export function trackAddToWishlist(item: Item) {
  track("AddToWishlist", { contents: contents([item]), value: value([item]), currency: "NGN" });
}

export function trackSearch(searchString: string) {
  track("Search", { search_string: searchString });
}

export function trackCompleteRegistration() {
  track("CompleteRegistration", {});
}