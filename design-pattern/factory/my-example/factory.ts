import { pathToFileURL } from "node:url";

export interface Product {
  operate(): string;
}

export class WoodProduct implements Product {
  operate(): string {
    return "Do wood thing";
  }
}

export class PlasticProduct implements Product {
  operate(): string {
    return "Do plastic thing";
  }
}

export abstract class Factory {
  abstract create(): Product;

  perform(): string {
    const product = this.create();
    return `Factory work with ${product.operate()}`;
  }
}

export class WoodFactory extends Factory {
  create(): Product {
    return new WoodProduct();
  }
}

export class PlasticFactory extends Factory {
  create(): Product {
    return new PlasticProduct();
  }
}

export function runFactory(factory: Factory): string {
  return factory.perform();
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  console.log(runFactory(new WoodFactory()));
  console.log(runFactory(new PlasticFactory()));
}
