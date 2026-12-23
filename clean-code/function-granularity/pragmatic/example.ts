// Pragmatic: gọn, tuyến tính, đọc một mạch
type Item = { price: number; qty: number };
export function checkout(items: Item[], coupon?: string): number {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const discount = coupon === 'SAVE10' ? subtotal * 0.1 : 0;
  return (subtotal - discount) * 1.08;
}
