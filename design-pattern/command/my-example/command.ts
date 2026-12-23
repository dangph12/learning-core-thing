import { pathToFileURL } from 'node:url';

export interface Command {
  execute(): string;
}

export class Receiver {
  doSomething(): string {
    return 'Receiver: Done';
  }
}

export class MyCommand implements Command {
  constructor(private readonly receiver: Receiver) {}

  execute(): string {
    return this.receiver.doSomething();
  }
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const receiver = new Receiver();
  const command = new MyCommand(receiver);

  console.log(command.execute());
}
