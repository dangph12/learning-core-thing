import { Inject, Injectable, Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { pathToFileURL } from 'node:url';

export interface MoveStrategy {
  move(): string;
}

@Injectable()
export class FlyStrategy implements MoveStrategy {
  move(): string {
    return 'I am flying';
  }
}

@Injectable()
export class SwimStrategy implements MoveStrategy {
  move(): string {
    return 'I am swimming';
  }
}

export const MOVE_STRATEGY = 'MOVE_STRATEGY';

@Injectable()
export class Duck {
  @Inject(MOVE_STRATEGY)
  private moveStrategy!: MoveStrategy;

  setStrategy(moveStrategy: MoveStrategy): void {
    this.moveStrategy = moveStrategy;
  }

  move(): string {
    return this.moveStrategy.move();
  }
}

@Module({
  providers: [
    {
      provide: MOVE_STRATEGY,
      // swap strategy here to change the behavior of Duck
      useClass: FlyStrategy
    },
    Duck
  ],
  exports: [Duck]
})
export class AppModule {}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const app = await NestFactory.createApplicationContext(AppModule);

  const duck = app.get(Duck);
  console.log(`Duck: ${duck.move()}`);

  duck.setStrategy(new SwimStrategy());
  console.log(`Duck (swapped): ${duck.move()}`);

  await app.close();
}
