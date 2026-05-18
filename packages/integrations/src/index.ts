export interface PaymentCheckoutSession {
  checkoutUrl?: string;
  orderId: string;
  providerOrderId: string;
  amount: number;
  currency: string;
  metadata?: Record<string, string>;
}

export interface PaymentProvider {
  createCheckoutSession(input: {
    orderId: string;
    amount: number;
    currency: string;
    receipt: string;
    customerId: string;
  }): Promise<PaymentCheckoutSession>;
  verifyWebhookSignature(payload: string, signature: string): boolean;
}

export class RazorpayPaymentProvider implements PaymentProvider {
  async createCheckoutSession(input: {
    orderId: string;
    amount: number;
    currency: string;
    receipt: string;
    customerId: string;
  }): Promise<PaymentCheckoutSession> {
    return {
      orderId: input.orderId,
      providerOrderId: `razorpay_order_${input.orderId}`,
      amount: input.amount,
      currency: input.currency,
      metadata: {
        receipt: input.receipt,
        customerId: input.customerId
      }
    };
  }

  verifyWebhookSignature(_payload: string, signature: string): boolean {
    return signature.length > 10;
  }
}

export interface StorageProvider {
  createPresignedReadUrl(storageKey: string, expiresInSeconds: number): Promise<string>;
}

export class S3StorageProvider implements StorageProvider {
  async createPresignedReadUrl(storageKey: string, expiresInSeconds: number): Promise<string> {
    return `https://storage.local/${storageKey}?expiresIn=${expiresInSeconds}`;
  }
}

