export interface PriceUpdate {
  readonly symbol: string;
  readonly price: number;
}

export type PriceListener = (update: PriceUpdate) => void;

export class StockTicker {
  private readonly listeners = new Set<PriceListener>();
  private readonly prices = new Map<string, number>();

  subscribe(listener: PriceListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  setPrice(symbol: string, price: number): void {
    if (price < 0) {
      throw new Error("Price cannot be negative");
    }

    const previous = this.prices.get(symbol);
    if (previous === price) {
      return; // skip duplicate updates
    }

    this.prices.set(symbol, price);
    const update: PriceUpdate = { symbol, price };
    for (const listener of this.listeners) {
      listener(update);
    }
  }
}
