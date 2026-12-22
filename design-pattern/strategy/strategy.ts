class Duck {
  name: string = '';
  constructor(name: string) {
    this.name = name;
  }
}

interface Flyable {
  fly: () => void;
}

interface Swimmable {
  swim: () => void;
}

class RubberDuck extends Duck implements Swimmable {
  public swim = () => {
    console.log('I am swimming');
  };
}

class Mallard extends Duck implements Flyable {
  public fly = () => {
    console.log('I am flying');
  };
}

const mallard = new Mallard('Goose');
const rubberDuck = new RubberDuck('Nya');
mallard.fly();
mallard.name = 'Mallard';
