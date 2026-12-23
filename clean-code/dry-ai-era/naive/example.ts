// Naive: gộp nhầm DTO khác domain, nhưng lại copy business rule ra 2 nơi
export type OrderOrInvoice = { id: string; amount: number; taxCode?: string };

export const cancelFeeCheckout = (hours: number, amt: number) =>
  hours >= 24 ? 0 : amt * 0.2;
export const cancelFeeMobile = (hours: number, amt: number) =>
  hours >= 24 ? 0 : amt * 0.2;
