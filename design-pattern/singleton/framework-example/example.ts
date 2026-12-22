import "reflect-metadata";
import { pathToFileURL } from "node:url";
import { Injectable, Module } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";

@Injectable()
export class CounterService {
  private count = 0;

  increment(): number {
    return ++this.count;
  }

  getValue(): number {
    return this.count;
  }
}

@Module({
  providers: [CounterService],
  exports: [CounterService],
})
export class AppModule {}

async function runExample(): Promise<void> {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false,
  });

  try {
    const first = app.get(CounterService);
    const second = app.get(CounterService);

    first.increment();
    console.log(`Same provider instance: ${first === second}`);
    console.log(`Value observed by second reference: ${second.getValue()}`);
  } finally {
    await app.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await runExample();
}
