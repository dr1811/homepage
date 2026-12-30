export const QUOTE_CART_KEY = "dr-quote-cart-v1";
export const QUOTE_CART_EVENT = "dr-quote-cart-change";

export type QuoteItem = {
  id: string;
  productSlug: string;
  productName: string;
  categoryName: string;
  sectionName: string;
  option: string;
  quantity: number;
};

function isQuoteItem(value: unknown): value is QuoteItem {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === "string" &&
    typeof item.productSlug === "string" &&
    typeof item.productName === "string" &&
    typeof item.categoryName === "string" &&
    typeof item.sectionName === "string" &&
    typeof item.option === "string" &&
    typeof item.quantity === "number" &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  );
}

function announceCartChange(): void {
  window.dispatchEvent(new Event(QUOTE_CART_EVENT));
}

export function getQuoteItems(): QuoteItem[] {
  const stored = window.localStorage.getItem(QUOTE_CART_KEY);
  if (!stored) return [];

  let parsed: unknown;
  try {
    parsed = JSON.parse(stored);
  } catch {
    throw new Error("저장된 견적함 데이터를 읽을 수 없습니다. 데이터를 확인해 주세요.");
  }
  if (!Array.isArray(parsed) || !parsed.every(isQuoteItem)) {
    throw new Error("저장된 견적함 데이터 형식이 올바르지 않습니다.");
  }
  return parsed;
}

function saveQuoteItems(items: QuoteItem[]): void {
  window.localStorage.setItem(QUOTE_CART_KEY, JSON.stringify(items));
  announceCartChange();
}

export function addQuoteItem(item: Omit<QuoteItem, "id">): void {
  const items = getQuoteItems();
  const existing = items.find(
    (saved) =>
      saved.productSlug === item.productSlug &&
      saved.option === item.option &&
      saved.sectionName === item.sectionName,
  );
  if (existing) {
    existing.quantity += item.quantity;
  } else {
    items.push({ ...item, id: window.crypto.randomUUID() });
  }
  saveQuoteItems(items);
}

export function updateQuoteQuantity(id: string, quantity: number): void {
  const items = getQuoteItems().map((item) =>
    item.id === id ? { ...item, quantity: Math.max(1, Math.floor(quantity)) } : item,
  );
  saveQuoteItems(items);
}

export function removeQuoteItem(id: string): void {
  saveQuoteItems(getQuoteItems().filter((item) => item.id !== id));
}

export function clearQuoteItems(): void {
  saveQuoteItems([]);
}
