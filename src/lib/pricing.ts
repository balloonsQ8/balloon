export interface PricingParams {
    subtotal: number;
    deliveryFee: number;
    coupon?: {
        type: "PERCENTAGE" | "FIXED";
        value: number;
        minCartAmount?: number | null;
    } | null;
}

export function calculateTotal({ subtotal, deliveryFee, coupon }: PricingParams) {
    let discount = 0;

    if (coupon) {
        const minAmount = coupon.minCartAmount || 0;
        if (subtotal >= minAmount) {
            if (coupon.type === "PERCENTAGE") {
                discount = subtotal * (coupon.value / 100);
            } else {
                discount = coupon.value;
            }
        }
    }

    const finalSubtotal = Math.max(0, subtotal - discount);
    return {
        subtotal,
        discount,
        deliveryFee,
        total: finalSubtotal + deliveryFee,
    };
}
