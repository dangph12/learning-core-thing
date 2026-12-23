// Pragmatic: `Result` cho domain error, `throw` cho infra error
export type Result<T, E> = { ok: true; value: T } | { ok: false; error: E };
export type OrderError =
  | { code: "INVALID_QTY" }
  | { code: "OUT_OF_STOCK"; available: number };

export class DbError extends Error {}

export function placeOrder(qty: number, stock: number, dbDown = false): Result<number, OrderError> {
  if (dbDown) throw new DbError("DB down");
  if (qty <= 0) return { ok: false, error: { code: "INVALID_QTY" } };
  if (qty > stock) return { ok: false, error: { code: "OUT_OF_STOCK", available: stock } };
  return { ok: true, value: qty * 100 };
}
