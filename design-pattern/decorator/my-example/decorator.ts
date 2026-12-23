import { pathToFileURL } from 'node:url';

export interface Drink {
  prepare(): string;
}

export class Espresso implements Drink {
  prepare(): string {
    return 'Espresso';
  }
}

// Why addons return drink?
export class DrinkAddon implements Drink {
  protected drink: Drink;

  constructor(drink: Drink) {
    this.drink = drink;
  }

  prepare(): string {
    return this.drink.prepare();
  }
}

export class WithCream extends DrinkAddon {
  override prepare(): string {
    return `Cream (${super.prepare()})`;
  }
}

export class WithFoam extends DrinkAddon {
  override prepare(): string {
    return `Foam (${super.prepare()})`;
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const order = new WithFoam(new WithCream(new Espresso()));
  console.log(order.prepare());
}
