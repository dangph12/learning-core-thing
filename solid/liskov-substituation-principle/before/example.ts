class Duck {
  quack() {
    console.log('Quack!');
  }
}

class RubberDuck extends Duck {
  quack() {
    throw new Error('Rubber ducks cannot quack!');
  }
}

const rubberDuck = new RubberDuck();
// This will throw an error because RubberDuck cannot quack.
rubberDuck.quack();
