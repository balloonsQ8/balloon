"use client";

import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { ShoppingCart } from "lucide-react";
import { useState } from "react";

export function AddToCartButton({
    item,
    type,
    balloonDetails
}: {
    item: any,
    type: "product" | "service",
    balloonDetails?: {
        inflationOptionId: string;
        deliveryDate?: string;
        price: number;
    }
}) {
    const { addToCart } = useCart();
    const [loading, setLoading] = useState(false);

    const handleAdd = () => {
        setLoading(true);
        addToCart({
            id: item.id,
            title: item.title,
            price: Number(item.price) + (balloonDetails?.price || 0),
            quantity: 1,
            image: item.images?.[0] || "",
            type,
            vendorId: item.vendorId,
            vendorName: item.vendor?.name || "Vendor",
            balloonDetails,
        });
        setTimeout(() => setLoading(false), 500);
    };

    return (
        <Button
            onClick={handleAdd}
            className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transform active:scale-95 transition-all ${loading ? "opacity-70" : ""
                }`}
        >
            <ShoppingCart className="w-5 h-5" />
            {loading ? "Added!" : "Add to Cart"}
        </Button>
    );
}
