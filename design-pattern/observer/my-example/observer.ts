import { pathToFileURL } from "node:url";

export abstract class Observer {
  public abstract update: () => void;
}

export class Publisher {
  private observers: Observer[] = [];

  public attach = (observer: Observer) => {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
    }
  };

  public detach = (observer: Observer) => {
    if (this.observers.includes(observer)) {
      this.observers = this.observers.filter((obs) => obs !== observer);
    }
  };

  public notify = () => {
    this.observers.forEach((observer) => {
      observer.update();
    });
  };
}

export class ConcreteObserver extends Observer {
  name: string;
  receivedCount = 0;

  constructor(name: string) {
    super();
    this.name = name;
  }

  public update = () => {
    this.receivedCount += 1;
    console.log(this.name, "receive notify");
  };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const publisher = new Publisher();
  const observerA = new ConcreteObserver("Observer A");
  const observerB = new ConcreteObserver("Observer B");
  publisher.attach(observerA);
  publisher.attach(observerB);
  publisher.notify();
  publisher.detach(observerA);
  publisher.notify();
}
