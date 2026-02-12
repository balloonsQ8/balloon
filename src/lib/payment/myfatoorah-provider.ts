
import { PaymentInitiateRequest, PaymentInitiateResponse, PaymentProvider, PaymentStatus } from './types';

export class MyFatoorahProvider implements PaymentProvider {
    name = 'MyFatoorah';

    async initiatePayment(request: PaymentInitiateRequest): Promise<PaymentInitiateResponse> {
        // In a real implementation, this would make an API call to MyFatoorah
        // For MVP/Sandbox, we simulate a successful initiation and return a mock redirect URL
        const transactionId = `MF-${request.orderId}-${Date.now()}`;

        // Simulate redirect to value
        const mockRedirectUrl = `/checkout/mock-gateway?provider=myfatoorah&transactionId=${transactionId}&callbackUrl=${encodeURIComponent(request.callbackUrl)}`;

        return {
            transactionId,
            status: 'PENDING',
            redirectUrl: mockRedirectUrl
        };
    }

    async checkStatus(transactionId: string): Promise<PaymentStatus> {
        // Mock check
        return 'PAID';
    }
}
