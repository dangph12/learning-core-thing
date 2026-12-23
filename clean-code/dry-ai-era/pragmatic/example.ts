// Pragmatic: DTO tách riêng theo domain, business rule gom 1 chỗ
export type OrderDto = { orderId: string; amount: number };
export type InvoiceDto = { invoiceId: string; amount: number; taxCode: string };

const FREE_CANCEL_HOURS = 24;
export const calcCancelFee = (hours: number, amt: number) =>
  hours >= FREE_CANCEL_HOURS ? 0 : amt * 0.2;

export const cancelFeeCheckout = calcCancelFee;
export const cancelFeeMobile = calcCancelFee;
