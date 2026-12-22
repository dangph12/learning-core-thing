type PaymentMethod = 'credit-card' | 'paypal';

function payment(method: PaymentMethod, amount: number) {
  if (method === 'credit-card') {
    console.log(`Credit card: ${amount}`);
  } else if (method === 'paypal') {
    console.log(`PayPal: ${amount}`);
  }
}

// Adding a payment method requires changing the type and this function.
payment('credit-card', 100);
payment('paypal', 200);
