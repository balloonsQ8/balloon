"use client";

import { useCart } from "@/context/CartContext";
import { Button } from "../ui/Button";
import { Star, ShoppingBag, Calendar } from "lucide-react";
import Link from "next/link";

interface ProductCardProps {
    item: any;
    type: "product" | "service";
}

export function ProductCard({ item, type }: ProductCardProps) {
    const { addToCart } = useCart();

    const handleAdd = (e: React.MouseEvent) => {
        e.preventDefault();
        addToCart({
            id: item.id,
            title: item.title,
            price: Number(type === "product" ? item.price : item.basePrice),
            image: item.images?.[0] || "",
            quantity: 1,
            type,
            vendorId: item.vendorId,
            vendorName: item.vendor.name,
        });
    };

    return (
        <Link href={`/${type}s/${item.id}`} className="group block h-full">
            <div className="bg-white rounded-2xl overflow-hidden border border-transparent hover:border-primary transition-all duration-300 hover:shadow-lg h-full flex flex-col relative">
                <div className="aspect-[4/5] relative bg-gray-50">
                    {/* Placeholder or Real Image */}
                    {/* Note: In a real app, use Next.js Image component here */}
                    <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${item.images?.[0] || 'https://placehold.co/400'})` }} />

                    {item.salePrice && (
                        <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-md">
                            SALE
                        </div>
                    )}
                    <button className="absolute top-3 right-3 bg-white p-2 rounded-full shadow-sm text-gray-400 hover:text-red-500 transition-colors">
                        <Star className="w-4 h-4" />
                    </button>

                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-between items-end text-white text-xs font-bold px-4 pb-4">
                        <span>{type === "product" ? "Quick View" : "Book Now"}</span>
                    </div>
                </div>

                <div className="p-4 flex flex-col flex-grow">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-gray-800 line-clamp-2 text-sm h-10 leading-tight group-hover:text-primary transition-colors">
                            {item.title}
                        </h3>
                    </div>

                    <div className="flex items-center gap-1 mb-3 text-xs text-gray-500">
                        <span className="font-medium bg-gray-100 px-2 py-0.5 rounded text-gray-600">{item.vendor?.name || item.vendorName}</span>
                        <span className="flex items-center gap-0.5 text-yellow-500"><Star className="w-3 h-3 fill-current" /> 4.8</span>
                    </div>

                    <div className="mt-auto flex items-center justify-between">
                        <span className="font-black text-lg text-primary">
                            {Number(type === "product" ? item.price : item.basePrice).toFixed(3)} <span className="text-xs font-normal text-gray-400">KWD</span>
                        </span>

                        <button
                            onClick={handleAdd}
                            className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                        >
                            {type === "product" ? <ShoppingBag className="w-4 h-4" /> : <Calendar className="w-4 h-4" />}
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
}
