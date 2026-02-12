
import { PaymentInitiateRequest, PaymentInitiateResponse, PaymentProvider, PaymentStatus } from './types';

export class TabbyProvider implements PaymentProvider {
    name = 'Tabby';

    async initiatePayment(request: PaymentInitiateRequest): Promise<PaymentInitiateResponse> {
        // In a real implementation, this would make an API call to Tabby
        const transactionId = `TB-${request.orderId}-${Date.now()}`;

        // Simulate redirect
        const mockRedirectUrl = `/checkout/mock-gateway?provider=tabby&transactionId=${transactionId}&callbackUrl=${encodeURIComponent(request.callbackUrl)}`;

        return {
            transactionId,
            status: 'PENDING',
            redirectUrl: mockRedirectUrl
        };
    }

    async checkStatus(transactionId: string): Promise<PaymentStatus> {
        return 'PAID';
    }
}
