// Rule: base $5 + $2/kg above 5kg (rounded up). Free standard if total >= $100. Express +$15 always.
export function shippingFee(
  total: number,
  weightKg: number,
  express = false
): number {
  if (weightKg <= 0 || total < 0) throw new RangeError('Invalid input');
  const extraKg = Math.max(0, Math.ceil(weightKg - 5));
  const standard = total >= 100 ? 0 : 5 + extraKg * 2;
  return standard + (express ? 15 : 0);
}
