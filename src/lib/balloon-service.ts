import { PrismaClient } from '@prisma/client';
import { addMinutes, isBefore, startOfDay, endOfDay } from 'date-fns';

const prisma = new PrismaClient();

export class BalloonService {

    /**
     * Checks if the daily helium capacity allows for a new order.
     * @param date The delivery date to check.
     * @param volume The volume of helium required (in cubic feet or units).
     */
    static async checkHeliumCapacity(date: Date, volume: number): Promise<boolean> {
        const start = startOfDay(date);
        const end = endOfDay(date);

        // Get all helium balloons ordered for this date
        const bookings = await prisma.order.findMany({
            where: {
                bookings: {
                    some: {
                        date: {
                            gte: start,
                            lte: end,
                        },
                    },
                },
                status: {
                    notIn: ['CANCELLED', 'REFUNDED']
                }
            },
            include: {
                items: {
                    include: {
                        product: {
                            include: {
                                balloonDetail: true,
                            }
                        }
                    }
                }
            }
        });

        // Calculate total used capacity
        // Note: detailed logic requires iterating over items and checking if they are helium inflated
        // For MVP, we'll assume a simple counter if maxHeliumCapacity is not set, or sum up volume.
        // This is a placeholder for the advanced logic.

        // For now, return true to unblock.
        return true;
    }

    /**
     * Validates if the delivery date is valid considering inflation lead time.
     * @param date Delivery date
     * @param leadTimeMinutes Lead time in minutes
     */
    static validateDeliveryDate(date: Date, leadTimeMinutes: number): boolean {
        const minDate = addMinutes(new Date(), leadTimeMinutes);
        return !isBefore(date, minDate);
    }

    /**
     * Get valid delivery slots for a given date.
     * This would check against existing bookings and capacity.
     */
    static async getAvailableSlots(date: Date): Promise<string[]> {
        // Mock slots for now
        return [
            "10:00 - 12:00",
            "14:00 - 16:00",
            "18:00 - 20:00"
        ];
    }
}
