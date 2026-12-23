import { pathToFileURL } from "node:url";

export interface MoveStrategy {
  move(): string;
}

export class FlyStrategy implements MoveStrategy {
  move(): string {
    return "I am flying";
  }
}

export class SwimStrategy implements MoveStrategy {
  move(): string {
    return "I am swimming";
  }
}

export class Duck {
  name: string;
  private moveStrategy: MoveStrategy;

  constructor(name: string, moveStrategy: MoveStrategy) {
    this.name = name;
    this.moveStrategy = moveStrategy;
  }

  setStrategy(moveStrategy: MoveStrategy): void {
    this.moveStrategy = moveStrategy;
  }

  move(): string {
    return this.moveStrategy.move();
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const mallard = new Duck("Mallard", new FlyStrategy());
  const rubberDuck = new Duck("Rubber", new SwimStrategy());

  console.log(`${mallard.name}: ${mallard.move()}`);
  console.log(`${rubberDuck.name}: ${rubberDuck.move()}`);

  mallard.setStrategy(new SwimStrategy());
  console.log(`${mallard.name} (swapped): ${mallard.move()}`);
}
