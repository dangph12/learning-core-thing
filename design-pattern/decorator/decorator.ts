interface Drink {
  prepare(): string;
}

class Espresso implements Drink {
  prepare(): string {
    return "Espresso"
  }
}

// whyyyyyy
class DrinkAddon implements Drink {
  protected drink: Drink;

  constructor(drink: Drink) {
    this.drink = drink
  }

  prepare(): string {
    return this.drink.prepare()
  }
}

class WithCream extends DrinkAddon {
  override prepare(): string {
    return `Cream (${super.prepare()})`
  }
}

class WithFoam extends DrinkAddon {
  override prepare(): string {
    return `Foam (${super.prepare()})`
  }
}

const order = new WithFoam(new WithCream(new Espresso()))
console.log(order.prepare())
