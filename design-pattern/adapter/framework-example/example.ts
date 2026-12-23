import "reflect-metadata";
import { pathToFileURL } from "node:url";
import { Inject, Injectable, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";

export interface AppLogger {
  info(message: string): string;
}

export const APP_LOGGER = Symbol("APP_LOGGER");

// Simulated third-party / legacy logger with an incompatible API
export class LegacyLogger {
  writeLine(level: "INFO" | "ERROR", text: string): string {
    return `[${level}] ${text}`;
  }
}

// Adapter translating LegacyLogger to the AppLogger interface expected by Nest services
@Injectable()
export class LegacyLoggerAdapter implements AppLogger {
  constructor(
    @Inject(LegacyLogger) private readonly legacyLogger: LegacyLogger,
  ) {}

  info(message: string): string {
    return this.legacyLogger.writeLine("INFO", message);
  }
}

@Injectable()
export class GreetingService {
  constructor(@Inject(APP_LOGGER) private readonly logger: AppLogger) {}

  greet(name: string): string {
    return this.logger.info(`Hello, ${name}`);
  }
}

@Module({
  providers: [
    LegacyLogger,
    {
      provide: APP_LOGGER,
      useClass: LegacyLoggerAdapter,
    },
    GreetingService,
  ],
  exports: [GreetingService, APP_LOGGER],
})
export class AppModule {}

async function runExample(): Promise<void> {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false,
  });

  try {
    const greetingService = app.get(GreetingService);
    console.log(greetingService.greet("NestJS"));
  } finally {
    await app.close();
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  await runExample();
}
