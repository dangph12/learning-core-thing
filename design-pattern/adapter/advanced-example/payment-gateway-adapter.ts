export interface ChargeRequest {
  amountDollars: number;
  currency: "USD" | "EUR";
  referenceId: string;
}

export interface ChargeResult {
  transactionId: string;
  status: "succeeded" | "pending" | "failed";
}

export interface PaymentGateway {
  charge(request: ChargeRequest): ChargeResult;
}

// Legacy third-party SDK with incompatible method name, units (cents), and status codes
export interface LegacyChargePayload {
  amount_cents: number;
  currency_code: string;
  order_ref: string;
}

export interface LegacyChargeResponse {
  txn_id: string;
  code: 200 | 202 | 402 | 500;
  error_message?: string;
}

export class LegacyBankClient {
  executePayment(payload: LegacyChargePayload): LegacyChargeResponse {
    if (payload.amount_cents <= 0) {
      return {
        txn_id: "",
        code: 402,
        error_message: "Amount must be positive",
      };
    }

    return {
      txn_id: `LEGACY-${payload.order_ref}-${payload.amount_cents}`,
      code: payload.amount_cents > 100_000 ? 202 : 200,
    };
  }
}

export class LegacyBankAdapter implements PaymentGateway {
  constructor(private readonly client: LegacyBankClient) {}

  charge(request: ChargeRequest): ChargeResult {
    if (!request.referenceId.trim()) {
      throw new Error("Reference ID cannot be empty");
    }

    const amountCents = Math.round(request.amountDollars * 100);
    const response = this.client.executePayment({
      amount_cents: amountCents,
      currency_code: request.currency.toLowerCase(),
      order_ref: request.referenceId,
    });

    if (response.code === 402 || response.code === 500) {
      throw new Error(
        `Legacy payment failed (${response.code}): ${response.error_message ?? "Unknown error"}`,
      );
    }

    return {
      transactionId: response.txn_id,
      status: response.code === 202 ? "pending" : "succeeded",
    };
  }
}
