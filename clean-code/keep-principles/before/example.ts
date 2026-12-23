// Before: mơ hồ, boolean flags, lồng if sâu
export function proc(
  o: { amt: number; st: number; vip: boolean },
  f1: boolean,
  f2: boolean
): string {
  if (o.st === 2) {
    if (o.amt > 0) {
      const total = o.vip ? o.amt * 0.85 : o.amt;
      return f1 ? `DRY:${total}` : f2 ? `PRI:${total}` : `OK:${total}`;
    }
    return 'invalid';
  }
  return 'not_paid';
}
// proc(order, true, false) -> không ai biết true/false là gì
