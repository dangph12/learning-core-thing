interface Menu {
  setVegetarianItems(): void;
  setNonVegetarianItems(): void;
}

class VegetarianMenu implements Menu {
  setVegetarianItems(): void {
    console.log('Setting vegetarian items');
  }

  setNonVegetarianItems(): void {
    throw new Error('Non-vegetarian items are not supported in VegetarianMenu');
  }
}

class NonVegetarianMenu implements Menu {
  setVegetarianItems(): void {
    throw new Error('Vegetarian items are not supported in NonVegetarianMenu');
  }

  setNonVegetarianItems(): void {
    console.log('Setting non-vegetarian items');
  }
}

const vegetarianMenu = new VegetarianMenu();
vegetarianMenu.setVegetarianItems();
vegetarianMenu.setNonVegetarianItems(); // Throws an error
