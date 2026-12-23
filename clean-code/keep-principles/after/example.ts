// After: tên rõ, options object, early return
type Order = { amount: number; status: 'draft' | 'paid'; isVip: boolean };
type Options = { mode: 'charge' | 'dry_run'; priority?: 'normal' | 'high' };

export function billOrder(order: Order, opts: Options): string {
  if (order.status !== 'paid') return 'not_paid';
  if (order.amount <= 0) return 'invalid';

  const total = order.isVip ? order.amount * 0.85 : order.amount;
  if (opts.mode === 'dry_run') return `DRY:${total}`;
  return `${opts.priority === 'high' ? 'PRI' : 'OK'}:${total}`;
}
