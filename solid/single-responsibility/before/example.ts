class RestaurantManager {
  prepareFood() {
    console.log('Preparing food');
  }

  processPayment() {
    console.log('Processing payment');
  }

  serveFood() {
    console.log('Serving food');
  }
}

const manager = new RestaurantManager();
manager.prepareFood();
manager.processPayment();
manager.serveFood();
