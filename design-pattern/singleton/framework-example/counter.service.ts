import { Injectable } from "@nestjs/common";

// Via injectable decorator, we can use this service as a singleton service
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
