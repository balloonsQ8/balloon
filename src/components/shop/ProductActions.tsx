'use client';

import { useState } from 'react';
import { AddToCartButton } from './AddToCartButton';
import BalloonOptions from './BalloonOptions';

interface ProductActionsProps {
    product: any; // Using any for now to bypass strict Prisma type checks until client regenerates fully
}

export function ProductActions({ product }: ProductActionsProps) {
    const [balloonSelection, setBalloonSelection] = useState<{
        inflationOptionId?: string;
        deliveryDate?: Date;
        isValid: boolean;
    }>({ isValid: true });

    const isBalloon = product.type === 'BALLOON' || !!product.balloonDetail;

    const handleBalloonSelectionChange = (selection: {
        inflationOptionId?: string;
        deliveryDate?: Date;
        isValid: boolean;
    }) => {
        setBalloonSelection(selection);
    };

    const getInflationPrice = () => {
        if (!balloonSelection.inflationOptionId) return 0;
        const option = product.balloonDetail?.inflationOptions?.find((o: any) => o.id === balloonSelection.inflationOptionId);
        return option?.price || 0;
    };

    // Determine if we can add to cart
    const canAddToCart = !isBalloon || balloonSelection.isValid;

    const balloonDetailsForCart = isBalloon && balloonSelection.inflationOptionId ? {
        inflationOptionId: balloonSelection.inflationOptionId,
        deliveryDate: balloonSelection.deliveryDate?.toISOString(),
        price: getInflationPrice()
    } : undefined;

    return (
        <div className="space-y-6">
            {isBalloon && product.balloonDetail && (
                <BalloonOptions
                    balloonDetail={product.balloonDetail}
                    onSelectionChange={handleBalloonSelectionChange}
                />
            )}

            <div className="space-y-4">
                <AddToCartButton
                    item={product}
                    type="product"
                    balloonDetails={balloonDetailsForCart}
                />
                {!canAddToCart && (
                    <p className="text-sm text-red-500 text-center">
                        Please complete balloon options to add to cart.
                    </p>
                )}
                <p className="text-sm text-muted-foreground italic text-center">
                    Currently in stock: {product.stock} units
                </p>
            </div>
        </div>
    );
}
