import { NextResponse } from "next/server";
import { PaymentFactory } from "@/lib/payment/payment-factory";
import { z } from "zod";
import prisma from "@/lib/prisma";

// Validation Schema
const checkoutSchema = z.object({
    items: z.array(z.object({
        id: z.string(),
        quantity: z.number().min(1),
        price: z.number(),
        // Validate balloon details if type is BALLOON
        balloonDetails: z.object({
            inflationOptionId: z.string().optional(),
            deliveryDate: z.string().optional(),
        }).optional()
    })),
    paymentMethod: z.enum(['cod', 'myfatoorah', 'tabby']),
    addressId: z.string(),
});

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { items, paymentMethod, addressId } = checkoutSchema.parse(body);

        // TODO: Get User from Session
        const userId = "user_123";

        // Calculate Total (In simplified version, trusting client price or re-fetching)
        // Ideally: re-fetch prices from DB to ensure security
        const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

        // Create Order in DB (Pending Status)
        const order = await prisma.order.create({
            data: {
                userId,
                status: 'PENDING',
                total: totalAmount,
                paymentMethod,
                items: {
                    create: items.map(item => ({
                        productId: item.id, // Assuming all are products for simplicity in this schema
                        quantity: item.quantity,
                        price: item.price
                    }))
                }
            }
        });

        // Initiate Payment
        const paymentProvider = PaymentFactory.getProvider(paymentMethod);
        const paymentResult = await paymentProvider.initiatePayment({
            amount: totalAmount,
            currency: "KWD",
            orderId: order.id,
            customer: {
                id: userId,
                email: "test@example.com",
                name: "Test User",
                phone: "12345678"
            },
            callbackUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/callback`,
            errorUrl: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/checkout/error`,
            description: `Order #${order.id}`
        });

        return NextResponse.json(paymentResult);

    } catch (error) {
        console.error("Checkout Error:", error);
        return NextResponse.json(
            { error: "Checkout failed", details: error instanceof Error ? error.message : "Unknown error" },
            { status: 400 }
        );
    }
}
