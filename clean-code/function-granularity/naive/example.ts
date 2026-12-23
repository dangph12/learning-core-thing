// Naive: cắt vụn quá mức -> nhảy qua nhiều hàm shallow
type Item = { price: number; qty: number };
export function checkout(items: Item[], coupon?: string): number {
  const sub = sumItems(items);
  const disc = getDiscount(sub, coupon);
  return addTax(sub - disc);
}
const lineTotal = (i: Item) => i.price * i.qty;
const sumItems = (items: Item[]) => items.reduce((s, i) => s + lineTotal(i), 0);
const getDiscount = (sub: number, c?: string) =>
  c === 'SAVE10' ? sub * 0.1 : 0;
const addTax = (amount: number) => amount * 1.08;
