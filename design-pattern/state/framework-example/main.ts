import { Injectable, Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { pathToFileURL } from 'node:url';

@Injectable()
export class Lamp {
  state: State = new OffState();

  press() {
    this.state.turn(this);
  }
}

export interface State {
  turn: (lamp: Lamp) => void;
}

export class OnState implements State {
  turn(lamp: Lamp) {
    lamp.state = new OffState();
    console.log('Lamp is now OFF');
  }
}

export class OffState implements State {
  turn(lamp: Lamp) {
    lamp.state = new OnState();
    console.log('Lamp is now ON');
  }
}

@Module({
  providers: [Lamp],
  exports: [Lamp]
})
export class AppModule {}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const app = await NestFactory.createApplicationContext(AppModule);

  const lamp = app.get(Lamp);
  lamp.press();
  lamp.press();

  await app.close();
}
