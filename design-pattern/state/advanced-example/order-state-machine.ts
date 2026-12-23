export interface OrderState {
  readonly name: "pending" | "paid" | "shipped" | "cancelled";
  pay(order: Order): void;
  ship(order: Order): void;
  cancel(order: Order): void;
}

export class Order {
  state: OrderState = new PendingOrderState();

  get status(): OrderState["name"] {
    return this.state.name;
  }

  pay(): void {
    this.state.pay(this);
  }

  ship(): void {
    this.state.ship(this);
  }

  cancel(): void {
    this.state.cancel(this);
  }
}

export class PendingOrderState implements OrderState {
  readonly name = "pending";

  pay(order: Order): void {
    order.state = new PaidOrderState();
  }

  ship(): void {
    throw new Error("Cannot ship an unpaid order");
  }

  cancel(order: Order): void {
    order.state = new CancelledOrderState();
  }
}

export class PaidOrderState implements OrderState {
  readonly name = "paid";

  pay(): void {
    throw new Error("Order is already paid");
  }

  ship(order: Order): void {
    order.state = new ShippedOrderState();
  }

  cancel(order: Order): void {
    order.state = new CancelledOrderState();
  }
}

export class ShippedOrderState implements OrderState {
  readonly name = "shipped";

  pay(): void {
    throw new Error("Order is already paid");
  }

  ship(): void {
    throw new Error("Order is already shipped");
  }

  cancel(): void {
    throw new Error("Cannot cancel a shipped order");
  }
}

export class CancelledOrderState implements OrderState {
  readonly name = "cancelled";

  pay(): void {
    throw new Error("Cannot pay for a cancelled order");
  }

  ship(): void {
    throw new Error("Cannot ship a cancelled order");
  }

  cancel(): void {
    throw new Error("Order is already cancelled");
  }
}
