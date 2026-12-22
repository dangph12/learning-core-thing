class Product {
  parts: string[] = [];

  public listParts(): void {
    console.log(`Product parts: ${this.parts.join(", ")}\n`);
  }
}

class Builder {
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
    this.product.parts.push("PartB");
  }

  build(): Product {
    const result = this.product;
    this.product = new Product;
    return result;
  }
}

const builder = new Builder()
builder.setPartA()
builder.setPartB()
builder.setPartC()
const fullProduct = builder.build()
console.log(fullProduct.listParts())

builder.setPartA()
builder.setPartC()
const partlyProduct = builder.build()
console.log(partlyProduct.listParts())
