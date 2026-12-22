import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module.ts";
import { CounterService } from "./counter.service.ts";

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
