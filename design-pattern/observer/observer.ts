abstract class Observer {
  public abstract update: () => void;
}

class Publisher {
  private observers: Observer[] = [];

  public attach = (observer: Observer) => {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
    }
  };

  public detach = (observer: Observer) => {
    if (this.observers.includes(observer)) {
      this.observers = this.observers.filter(obs => obs !== observer);
    }
  };

  public notify = () => {
    this.observers.forEach(observer => {
      observer.update();
    });
  };
}

class ConcreteObserver extends Observer {
  name: string = '';

  constructor(name: string) {
    super();
    this.name = name;
  }

  public update = () => {
    console.log(this.name, 'receive notify');
  };
}

const publisher = new Publisher();
const observerA = new ConcreteObserver('Observer A');
const observerB = new ConcreteObserver('Observer B');
publisher.attach(observerA);
publisher.attach(observerB);
publisher.notify();
publisher.detach(observerA);
publisher.notify();
