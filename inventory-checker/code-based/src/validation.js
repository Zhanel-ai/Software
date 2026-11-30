// Input validation only.
export function parseRequest(items, code, quantityText) {
  // Own keys only: "toString" or "__proto__" are not items.
  const item = Object.hasOwn(items, code) ? items[code] : undefined
  const text = String(quantityText).trim()
  if (!item || !/^\d{1,6}$/.test(text)) return { ok: false }
  return { ok: true, item, quantity: Number(text) }
}
