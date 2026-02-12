import { describe, it, expect } from 'vitest';
import { calculateTotal } from '../lib/pricing';

describe('Pricing Calculation', () => {
    it('calculates total without coupon', () => {
        const result = calculateTotal({ subtotal: 100, deliveryFee: 5 });
        expect(result.total).toBe(105);
        expect(result.discount).toBe(0);
    });

    it('applies percentage coupon', () => {
        const result = calculateTotal({
            subtotal: 100,
            deliveryFee: 5,
            coupon: { type: 'PERCENTAGE', value: 10 }
        });
        expect(result.discount).toBe(10);
        expect(result.total).toBe(95);
    });

    it('applies fixed coupon', () => {
        const result = calculateTotal({
            subtotal: 100,
            deliveryFee: 5,
            coupon: { type: 'FIXED', value: 15 }
        });
        expect(result.discount).toBe(15);
        expect(result.total).toBe(90);
    });

    it('respects min cart amount', () => {
        const result = calculateTotal({
            subtotal: 50,
            deliveryFee: 5,
            coupon: { type: 'FIXED', value: 15, minCartAmount: 100 }
        });
        expect(result.discount).toBe(0);
        expect(result.total).toBe(55);
    });

    it('prevents negative totals', () => {
        const result = calculateTotal({
            subtotal: 10,
            deliveryFee: 5,
            coupon: { type: 'FIXED', value: 100 }
        });
        expect(result.total).toBe(5); // 0 subtotal + 5 delivery
    });
});
