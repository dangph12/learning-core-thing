// fix conflicts with before/example.ts
export {};

interface VegetarianMenu {
  setVegetarianItems(): void;
}

interface NonVegetarianMenu {
  setNonVegetarianItems(): void;
}

class VegetarianMenuService implements VegetarianMenu {
  setVegetarianItems(): void {
    console.log('Setting vegetarian items');
  }
}

class NonVegetarianMenuService implements NonVegetarianMenu {
  setNonVegetarianItems(): void {
    console.log('Setting non-vegetarian items');
  }
}

const vegetarianMenuService = new VegetarianMenuService();
vegetarianMenuService.setVegetarianItems();

const nonVegetarianMenuService = new NonVegetarianMenuService();
nonVegetarianMenuService.setNonVegetarianItems();
