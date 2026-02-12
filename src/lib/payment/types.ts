
export interface PaymentInitiateRequest {
    orderId: string;
    amount: number;
    currency: string;
    description?: string;
    metadata?: Record<string, string>;
    customer?: {
        id: string;
        email: string;
        name: string;
        phone: string;
    };
    callbackUrl: string;
    errorUrl: string;
    language?: 'ar' | 'en';
}

export interface PaymentInitiateResponse {
    transactionId: string;
    redirectUrl?: string; // If redirection is needed (MyFatoorah, Tabby)
    status: 'PENDING' | 'COMPLETED' | 'FAILED';
}

export interface PaymentProvider {
    name: string;
    initiatePayment(request: PaymentInitiateRequest): Promise<PaymentInitiateResponse>;
    checkStatus(transactionId: string): Promise<PaymentStatus>;
}

export type PaymentStatus = 'PAID' | 'PENDING' | 'FAILED' | 'CANCELLED';
