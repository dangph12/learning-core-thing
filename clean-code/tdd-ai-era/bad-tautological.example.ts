// ANTI-PATTERN: lặp lại đúng công thức implementation -> code sai thì test vẫn xanh.
import { shippingFee } from './pricing.ts';

export function badCheck(weightKg: number): boolean {
  return (
    shippingFee(50, weightKg) === 5 + Math.max(0, Math.ceil(weightKg - 5)) * 2
  );
}
