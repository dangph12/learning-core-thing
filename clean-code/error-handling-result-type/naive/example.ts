// Naive: `throw` untyped -> chữ ký hàm giấu toàn bộ lỗi nghiệp vụ
export function placeOrder(qty: number, stock: number): number {
  if (qty <= 0) throw new Error("INVALID_QTY");
  if (qty > stock) throw new Error("OUT_OF_STOCK");
  return qty * 100;
}
