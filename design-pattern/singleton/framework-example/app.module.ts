import { Module } from "@nestjs/common";
import { CounterService } from "./counter.service.ts";

@Module({
  providers: [CounterService],
  exports: [CounterService],
})
export class AppModule {}
