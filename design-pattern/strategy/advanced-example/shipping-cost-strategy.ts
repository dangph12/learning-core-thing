export interface OrderDetails {
  readonly weightKg: number;
  readonly subtotal: number;
}

export interface ShippingStrategy {
  readonly name: string;
  calculate(order: OrderDetails): number;
}

export class StandardShipping implements ShippingStrategy {
  readonly name = "standard";

  calculate(order: OrderDetails): number {
    return 5 + order.weightKg * 2;
  }
}

export class ExpressShipping implements ShippingStrategy {
  readonly name = "express";

  calculate(order: OrderDetails): number {
    return 15 + order.weightKg * 4;
  }
}

export class FreeOverThresholdShipping implements ShippingStrategy {
  readonly name = "free-over-threshold";

  constructor(
    private readonly threshold: number,
    private readonly fallback: ShippingStrategy,
  ) {}

  calculate(order: OrderDetails): number {
    if (order.subtotal >= this.threshold) {
      return 0;
    }
    return this.fallback.calculate(order);
  }
}

export class CheckoutPricer {
  constructor(private strategy: ShippingStrategy) {}

  setStrategy(strategy: ShippingStrategy): void {
    this.strategy = strategy;
  }

  quote(order: OrderDetails): number {
    if (order.weightKg < 0 || order.subtotal < 0) {
      throw new Error("Order values cannot be negative");
    }
    return this.strategy.calculate(order);
  }
}
