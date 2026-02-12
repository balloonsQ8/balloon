"use client";

import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";
import { Trash2, Plus, Minus, ArrowRight, ShoppingCart } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CartPage() {
    const { cart, removeFromCart, updateQuantity, total, itemCount } = useCart();

    if (itemCount === 0) {
        return (
            <div className="container mx-auto px-4 h-[60vh] flex flex-col items-center justify-center space-y-6">
                <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center text-muted-foreground">
                    <ShoppingCart className="w-12 h-12" />
                </div>
                <h1 className="text-3xl font-black">Your cart is empty</h1>
                <p className="text-muted-foreground">Browse our toys and services to fill it up!</p>
                <Link href="/shop">
                    <Button size="lg" className="rounded-full">Start Shopping</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <h1 className="text-4xl font-black mb-12">Your Cart</h1>

            <div className="grid lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-6">
                    {cart.map((item) => (
                        <motion.div
                            layout
                            key={item.id}
                            className="flex items-center gap-6 bg-white p-6 rounded-3xl shadow-sm border border-muted"
                        >
                            <div className="w-24 h-24 bg-muted rounded-2xl shrink-0"></div>

                            <div className="flex-grow space-y-1">
                                <div className="flex justify-between">
                                    <h3 className="font-bold text-lg">{item.title}</h3>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-muted-foreground hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                                <p className="text-sm text-primary font-medium">{item.vendorName}</p>
                                <div className="text-xs bg-secondary/50 text-secondary-foreground inline-block px-2 py-0.5 rounded capitalize">
                                    {item.type}
                                </div>

                                <div className="flex justify-between items-end mt-4">
                                    <div className="flex items-center gap-3 bg-muted/50 rounded-xl p-1">
                                        <button
                                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                            className="p-1 hover:bg-white rounded-lg transition-all"
                                        >
                                            <Minus className="w-4 h-4" />
                                        </button>
                                        <span className="font-bold w-6 text-center">{item.quantity}</span>
                                        <button
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                            className="p-1 hover:bg-white rounded-lg transition-all"
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <span className="text-xl font-black">
                                        {(item.price * item.quantity).toFixed(3)} KWD
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="space-y-6">
                    <div className="bg-white p-8 rounded-3xl shadow-xl border border-primary/5 space-y-6 sticky top-24">
                        <h2 className="text-2xl font-black">Order Summary</h2>

                        <div className="space-y-4">
                            <div className="flex justify-between text-muted-foreground">
                                <span>Subtotal</span>
                                <span className="font-medium text-foreground">{total.toFixed(3)} KWD</span>
                            </div>
                            <div className="flex justify-between text-muted-foreground">
                                <span>Delivery Fee</span>
                                <span className="font-medium text-foreground">2.000 KWD</span>
                            </div>
                            <hr />
                            <div className="flex justify-between text-2xl font-black">
                                <span>Total</span>
                                <span className="text-primary">{(total + 2).toFixed(3)} KWD</span>
                            </div>
                        </div>

                        <Link href="/checkout" className="block">
                            <Button className="w-full py-6 rounded-2xl text-lg font-bold shadow-lg shadow-primary/20 gap-2">
                                Checkout <ArrowRight className="w-5 h-5" />
                            </Button>
                        </Link>

                        <div className="text-center">
                            <p className="text-xs text-muted-foreground">
                                Secure checkout powered by Balloonat
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
