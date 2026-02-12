
'use client';

import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';

function MockGatewayContent() {
    const searchParams = useSearchParams();
    const router = useRouter();

    const provider = searchParams.get('provider');
    const transactionId = searchParams.get('transactionId');
    const callbackUrl = searchParams.get('callbackUrl');

    const handleSuccess = () => {
        if (callbackUrl) {
            router.push(`${callbackUrl}?status=success&id=${transactionId}`);
        }
    };

    const handleFailure = () => {
        if (callbackUrl) {
            router.push(`${callbackUrl}?status=failed&id=${transactionId}`);
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-8 bg-gray-50">
            <div className="bg-white p-8 rounded-xl shadow-lg max-w-md w-full text-center space-y-6">
                <h1 className="text-2xl font-bold">Mock Payment Gateway</h1>
                <div className="bg-gray-100 p-4 rounded-lg text-left text-sm">
                    <p><strong>Provider:</strong> {provider}</p>
                    <p><strong>Transaction ID:</strong> {transactionId}</p>
                </div>

                <p className="text-muted-foreground">
                    Simulating payment process...
                </p>

                <div className="grid grid-cols-2 gap-4">
                    <button
                        onClick={handleSuccess}
                        className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg transition-colors"
                    >
                        Simulate Success
                    </button>
                    <button
                        onClick={handleFailure}
                        className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-lg transition-colors"
                    >
                        Simulate Failure
                    </button>
                </div>
            </div>
        </div>
    );
}

export default function MockGatewayPage() {
    return (
        <Suspense fallback={<div>Loading gateway...</div>}>
            <MockGatewayContent />
        </Suspense>
    );
}
