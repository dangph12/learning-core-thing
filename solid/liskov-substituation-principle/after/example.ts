export {};

interface Duck {
  swim(): void;
}

interface Quackable {
  quack(): void;
}

class MallardDuck implements Duck, Quackable {
  swim() {
    console.log('Swimming');
  }
  quack() {
    console.log('Quack!');
  }
}

class RubberDuck implements Duck {
  swim() {
    console.log('Floating');
  }
  squeak() {
    console.log('Squeak!');
  }
}

function quack(duck: Quackable) {
  duck.quack();
}

const ducks: Duck[] = [new MallardDuck(), new RubberDuck()];
ducks.forEach(duck => duck.swim());
quack(new MallardDuck());
