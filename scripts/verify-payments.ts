import { PaymentFactory } from '../src/lib/payment/payment-factory';

async function main() {
    console.log('Testing Payment Factory...');

    const providers = ['COD', 'MYFATOORAH', 'TABBY'];

    for (const method of providers) {
        console.log(`\n--- Testing ${method} ---`);
        try {
            const provider = PaymentFactory.getProvider(method);
            console.log(`Provider instance created: ${provider.name}`);

            const mockRequest = {
                orderId: 'test-order-123',
                amount: 10.000,
                currency: 'KWD',
                customerName: 'Test User',
                customerEmail: 'test@example.com',
                callbackUrl: 'http://localhost:3000/callback',
                errorUrl: 'http://localhost:3000/error'
            };

            const response = await provider.initiatePayment(mockRequest);
            console.log('Initiate Payment Response:', response);

        } catch (e: any) {
            console.error(`Error testing ${method}:`, e.message);
        }
    }
}

main();
