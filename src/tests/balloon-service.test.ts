import { describe, it, expect, vi } from 'vitest';
import { BalloonService } from '../lib/balloon-service';
import { addMinutes, subMinutes } from 'date-fns';

// Mock Prisma Client
vi.mock('../lib/prisma', () => ({
    default: {
        order: {
            findMany: vi.fn(),
        },
    },
}));

describe('BalloonService', () => {
    describe('validateDeliveryDate', () => {
        it('should return true for a delivery date after the lead time', () => {
            const leadTime = 60; // 1 hour
            const validDate = addMinutes(new Date(), leadTime + 10);
            expect(BalloonService.validateDeliveryDate(validDate, leadTime)).toBe(true);
        });

        it('should return false for a delivery date before the lead time', () => {
            const leadTime = 60; // 1 hour
            const invalidDate = addMinutes(new Date(), leadTime - 10);
            expect(BalloonService.validateDeliveryDate(invalidDate, leadTime)).toBe(false);
        });

        it('should return false for a past date', () => {
            const leadTime = 60;
            const pastDate = subMinutes(new Date(), 10);
            expect(BalloonService.validateDeliveryDate(pastDate, leadTime)).toBe(false);
        });
    });

    describe('checkHeliumCapacity', () => {
        it('should return true (unblocking behavior for MVP)', async () => {
            const result = await BalloonService.checkHeliumCapacity(new Date(), 10);
            expect(result).toBe(true);
        });
    });

    describe('getAvailableSlots', () => {
        it('should return a list of slots', async () => {
            const slots = await BalloonService.getAvailableSlots(new Date());
            expect(slots.length).toBeGreaterThan(0);
            expect(slots).toContain("10:00 - 12:00");
        });
    });
});
