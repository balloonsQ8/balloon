'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';

export default function CheckoutPage() {
    const { cart, total } = useCart();
    const { data: session } = useSession();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [selectedAddress, setSelectedAddress] = useState<string>('default-address-id'); // Mock
    const [paymentMethod, setPaymentMethod] = useState<string>('COD');

    if (cart.length === 0) {
        return (
            <div className="container mx-auto p-8 text-center">
                <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
                <button onClick={() => router.push('/shop')} className="text-blue-600 underline">
                    Go shopping
                </button>
            </div>
        );
    }

    const handleCheckout = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    items: cart,
                    addressId: selectedAddress,
                    paymentMethod,
                    couponCode: '' // Add coupon logic later
                })
            });

            if (!res.ok) {
                const error = await res.json();
                alert(error.message || 'Checkout failed');
                setLoading(false);
                return;
            }

            const data = await res.json();

            // Handle redirect based on payment provider response
            if (data.payment.redirectUrl) {
                window.location.href = data.payment.redirectUrl;
            } else if (data.payment.status === 'PENDING') {
                // COD
                router.push(`/checkout/success?orderId=${data.orderId}`);
            }

        } catch (error) {
            console.error(error);
            alert('An unexpected error occurred.');
            setLoading(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Checkout</h1>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="md:col-span-2 space-y-8">
                    {/* Address Section */}
                    <div className="bg-white p-6 rounded-lg border shadow-sm">
                        <h2 className="text-xl font-semibold mb-4">Shipping Address</h2>
                        <div className="p-4 border rounded bg-gray-50">
                            <p className="font-medium">{session?.user?.name}</p>
                            <p className="text-gray-600">Al-Kuwait, Block 1, Street 1, House 1</p>
                            <p className="text-xs text-muted-foreground mt-2">(Mock Address - User address management to be implemented)</p>
                        </div>
                    </div>

                    {/* Payment Method */}
                    <div className="bg-white p-6 rounded-lg border shadow-sm">
                        <h2 className="text-xl font-semibold mb-4">Payment Method</h2>
                        <div className="space-y-3">
                            <label className={`flex items-center gap-3 p-4 border rounded cursor-pointer transition-colors ${paymentMethod === 'COD' ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'}`}>
                                <input
                                    type="radio"
                                    name="payment"
                                    value="COD"
                                    checked={paymentMethod === 'COD'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                />
                                <span className="font-medium">Cash on Delivery (COD)</span>
                            </label>
                            <label className={`flex items-center gap-3 p-4 border rounded cursor-pointer transition-colors ${paymentMethod === 'MYFATOORAH' ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'}`}>
                                <input
                                    type="radio"
                                    name="payment"
                                    value="MYFATOORAH"
                                    checked={paymentMethod === 'MYFATOORAH'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                />
                                <span className="font-medium">KNET / Credit Card (MyFatoorah)</span>
                            </label>
                            <label className={`flex items-center gap-3 p-4 border rounded cursor-pointer transition-colors ${paymentMethod === 'TABBY' ? 'border-blue-500 bg-blue-50' : 'hover:bg-gray-50'}`}>
                                <input
                                    type="radio"
                                    name="payment"
                                    value="TABBY"
                                    checked={paymentMethod === 'TABBY'}
                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                />
                                <span className="font-medium">Tabby (Split in 4)</span>
                            </label>
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="bg-white p-6 rounded-lg border shadow-sm h-fit space-y-4">
                    <h2 className="text-xl font-semibold">Order Summary</h2>
                    <div className="space-y-2 text-sm">
                        {cart.map(item => (
                            <div key={item.id + JSON.stringify(item.balloonDetails)} className="flex justify-between">
                                <span>{item.quantity}x {item.title}</span>
                                <span>{(item.price * item.quantity).toFixed(3)} KWD</span>
                            </div>
                        ))}
                    </div>
                    <div className="border-t pt-4 flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>{total.toFixed(3)} KWD</span>
                    </div>
                    <button
                        onClick={handleCheckout}
                        disabled={loading}
                        className="w-full py-4 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 disabled:opacity-50"
                    >
                        {loading ? 'Processing...' : 'Place Order'}
                    </button>
                    <p className="text-xs text-center text-gray-500">
                        By placing an order, you agree to our Terms of Service.
                    </p>
                </div>
            </div>
        </div>
    );
}
