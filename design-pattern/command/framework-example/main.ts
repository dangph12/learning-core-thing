import { Inject, Injectable, Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { pathToFileURL } from 'node:url';

export interface Command {
  execute(): string;
}

@Injectable()
export class LightReceiver {
  turnOn(): string {
    return 'Light is on';
  }
}

@Injectable()
export class LightOnCommand implements Command {
  @Inject(LightReceiver)
  private lightReceiver!: LightReceiver;

  execute(): string {
    return this.lightReceiver.turnOn();
  }
}

@Module({
  providers: [LightOnCommand, LightReceiver],
  exports: [LightOnCommand]
})
export class AppModule {}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const app = await NestFactory.createApplicationContext(AppModule);
  const command = app.get(LightOnCommand);

  console.log(command.execute());

  await app.close();
}
