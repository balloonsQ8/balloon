import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

        const { cart, address, paymentMethod, total, discount } = await req.json();

        // Create a parent order for the customer
        const parentOrder = await prisma.order.create({
            data: {
                userId: session.user.id,
                customerEmail: session.user.email!,
                address: `${address.area}, Blk ${address.block}, St ${address.street}, Bldg ${address.building}`,
                totalAmount: total,
                discountAmount: discount,
                deliveryFee: 2.0,
                paymentProvider: paymentMethod,
                status: "PENDING",
            },
        });

        // Group items by vendor to create sub-orders
        const itemsByVendor = cart.reduce((acc: any, item: any) => {
            if (!acc[item.vendorId]) acc[item.vendorId] = [];
            acc[item.vendorId].push(item);
            return acc;
        }, {});

        for (const vendorId in itemsByVendor) {
            const vendorItems = itemsByVendor[vendorId];
            const vendorTotal = vendorItems.reduce((sum: number, i: any) => sum + i.price * i.quantity, 0);

            const subOrder = await prisma.order.create({
                data: {
                    userId: session.user.id,
                    vendorId: vendorId,
                    parentId: parentOrder.id,
                    customerEmail: session.user.email!,
                    address: parentOrder.address,
                    totalAmount: vendorTotal,
                    paymentProvider: paymentMethod,
                    status: "PENDING",
                },
            });

            for (const item of vendorItems) {
                if (item.type === "product") {
                    await prisma.orderItem.create({
                        data: {
                            orderId: subOrder.id,
                            productId: item.id,
                            quantity: item.quantity,
                            price: item.price,
                        },
                    });
                    // Update stock
                    await prisma.product.update({
                        where: { id: item.id },
                        data: { stock: { decrement: item.quantity } },
                    });
                } else {
                    // Create booking for service
                    await prisma.booking.create({
                        data: {
                            orderId: subOrder.id,
                            serviceId: item.id.split('-')[0], // Extract real service ID
                            date: new Date(item.bookingDetails.date),
                            startTime: item.bookingDetails.time,
                            endTime: item.bookingDetails.time, // Simplification
                        },
                    });
                }
            }
        }

        return NextResponse.json(parentOrder, { status: 201 });
    } catch (err) {
        console.error(err);
        return NextResponse.json({ message: "Order creation failed" }, { status: 500 });
    }
}
