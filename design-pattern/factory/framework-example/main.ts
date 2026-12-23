import { Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { pathToFileURL } from 'node:url';

export interface Logger {
  log(message: string): string;
}

export class ConsoleLogger implements Logger {
  log(message: string): string {
    return `[CONSOLE] ${message}`;
  }
}

// Why use symbol for injection token?
// Ensure that token is unique
export const LOGGER = Symbol('LOGGER');

@Module({
  providers: [
    {
      provide: LOGGER,
      // useFactory is a factory function that returns an instance of Logger
      useFactory: (): Logger => new ConsoleLogger()
    }
  ],
  exports: [LOGGER]
})
export class AppModule {}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const app = await NestFactory.createApplicationContext(AppModule);

  const logger = app.get<Logger>(LOGGER);

  console.log(logger.log('Factory created me!'));

  await app.close();
}
