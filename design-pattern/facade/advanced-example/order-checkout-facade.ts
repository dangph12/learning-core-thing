export class InventoryService {
  private readonly stock = new Map<string, number>([
    ["sku-1", 5],
    ["sku-2", 0],
  ]);

  reserve(sku: string, qty: number): boolean {
    const available = this.stock.get(sku) ?? 0;
    if (qty <= 0 || available < qty) {
      return false;
    }
    this.stock.set(sku, available - qty);
    return true;
  }

  release(sku: string, qty: number): void {
    const available = this.stock.get(sku) ?? 0;
    this.stock.set(sku, available + qty);
  }
}

export class PaymentService {
  charge(amount: number): boolean {
    return amount > 0 && amount <= 1_000;
  }
}

export class ShippingService {
  createLabel(sku: string, qty: number): string {
    return `SHIP-${sku}-x${qty}`;
  }
}

export interface CheckoutResult {
  orderId: string;
  trackingCode: string;
}

export class OrderCheckoutFacade {
  constructor(
    private readonly inventory: InventoryService,
    private readonly payment: PaymentService,
    private readonly shipping: ShippingService,
  ) {}

  placeOrder(sku: string, qty: number, totalAmount: number): CheckoutResult {
    if (!this.inventory.reserve(sku, qty)) {
      throw new Error(`Insufficient stock for ${sku}`);
    }

    if (!this.payment.charge(totalAmount)) {
      this.inventory.release(sku, qty);
      throw new Error("Payment declined");
    }

    const trackingCode = this.shipping.createLabel(sku, qty);
    return {
      orderId: `ORD-${sku}-${qty}`,
      trackingCode,
    };
  }
}
