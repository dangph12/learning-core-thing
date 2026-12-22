abstract class Payment {
  abstract pay(amount: number): void;
}

class CreditCard extends Payment {
  override pay(amount: number) {
    console.log(`Credit card: ${amount}`);
  }
}

class PayPal extends Payment {
  override pay(amount: number) {
    console.log(`PayPal: ${amount}`);
  }
}

// Add new payment types as subclasses without changing processPayment.

function processPayment(payment: Payment, amount: number) {
  payment.pay(amount);
}

const card = new CreditCard();
const paypal = new PayPal();

processPayment(card, 100);
processPayment(paypal, 200);
