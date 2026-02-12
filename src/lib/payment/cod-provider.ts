import { PaymentInitiateRequest, PaymentInitiateResponse, PaymentProvider, PaymentStatus } from './types';

export class CodProvider implements PaymentProvider {
    name = 'COD';

    async initiatePayment(request: PaymentInitiateRequest): Promise<PaymentInitiateResponse> {
        // COD is instant "success" in terms of initiation, but status remains PENDING until delivery
        return {
            transactionId: `COD-${request.orderId}-${Date.now()}`,
            status: 'PENDING',
            redirectUrl: `${request.callbackUrl}?status=success&id=COD-${request.orderId}`
        };
    }

    async checkStatus(transactionId: string): Promise<PaymentStatus> {
        // COD status is managed manually by admin/driver, but initially it's PENDING
        return 'PENDING';
    }
}
