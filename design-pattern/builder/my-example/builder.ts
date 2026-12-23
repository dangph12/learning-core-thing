import { pathToFileURL } from "node:url";

export class Product {
  parts: string[] = [];

  public listParts(): string {
    return `Product parts: ${this.parts.join(", ")}`;
  }
}

export class Builder {
  product: Product;

  constructor() {
    this.product = new Product();
  }

  setPartA(): void {
    this.product.parts.push("PartA");
  }

  setPartB(): void {
    this.product.parts.push("PartB");
  }

  setPartC(): void {
    this.product.parts.push("PartC");
  }

  build(): Product {
    const result = this.product;
    this.product = new Product();
    return result;
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const builder = new Builder();
  builder.setPartA();
  builder.setPartB();
  builder.setPartC();
  const fullProduct = builder.build();
  console.log(fullProduct.listParts());

  builder.setPartA();
  builder.setPartC();
  const partlyProduct = builder.build();
  console.log(partlyProduct.listParts());
}
