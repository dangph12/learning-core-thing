interface Command {
    execute(): void;
}

class Receiver {
    doSomething(): void {
        console.log('Receiver: Done');
    }
}

class MyCommand implements Command {
    constructor(private receiver: Receiver) {}

    execute(): void {
        this.receiver.doSomething();
    }
}

class Invoker {
    constructor(private command: Command) {}

    run(): void {
        this.command.execute();
    }
}

const receiver = new Receiver();
const command = new MyCommand(receiver);
const invoker = new Invoker(command);

invoker.run();
