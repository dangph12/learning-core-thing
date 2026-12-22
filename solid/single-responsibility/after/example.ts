class Chef {
  prepareFood() {
    console.log('Preparing food');
  }
}

class Cashier {
  processPayment() {
    console.log('Processing payment');
  }
}

class Waiter {
  serveFood() {
    console.log('Serving food');
  }
}

const chef = new Chef();
chef.prepareFood();

const cashier = new Cashier();
cashier.processPayment();

const waiter = new Waiter();
waiter.serveFood();
