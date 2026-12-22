interface Product {
  operate(): string;
}

class WoodProduct implements Product {
  operate(): string {
    return `Do wood thing`;
  }
}

class PlasticProduct implements Product {
  operate(): string {
    return `Do plastic thing`;
  }
}

abstract class Factory {
  abstract create(): Product;

  perform(): string {
    const product = this.create();
    return `Factory work with ${product.operate()}`;
  }
}

class WoodFactory extends Factory {
  create(): Product {
    return new WoodProduct();
  }
}

class PlasticFactory extends Factory {
  create(): Product {
    return new PlasticProduct();
  }
}

function runFactory(factory: Factory): void {
  console.log(factory.perform())
}

runFactory(new WoodFactory());
runFactory(new PlasticFactory());
