"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingCart, User, Search, Menu, X, ChevronDown } from "lucide-react";
import { Button } from "../ui/Button";

const categories = [
    {
        name: "Toys",
        href: "/shop?category=toys",
        sub: ["LEGO", "Dolls", "Action Figures"],
    },
    {
        name: "Party Supplies",
        href: "/shop?category=party-supplies",
        sub: ["Balloons", "Decorations", "Tableware"],
    },
    {
        name: "Services",
        href: "/shop?type=service",
        sub: ["Party Planning", "Magicians"],
    },
];

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeMega, setActiveMega] = useState<string | null>(null);

    return (
        <nav className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary font-display text-2xl pb-1">
                        B
                    </div>
                    <span className="font-bold text-2xl tracking-tight text-primary font-display">
                        balloonat<span className="text-secondary">.</span>
                    </span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8 h-full">
                    {categories.map((cat) => (
                        <div
                            key={cat.name}
                            className="group h-full flex items-center"
                            onMouseEnter={() => setActiveMega(cat.name)}
                            onMouseLeave={() => setActiveMega(null)}
                        >
                            <button className="flex items-center gap-1 hover:text-accent font-bold text-lg transition-colors">
                                {cat.name} <ChevronDown className="w-5 h-5 text-secondary" />
                            </button>

                            {activeMega === cat.name && (
                                <div className="absolute top-16 left-0 w-full bg-white border-b shadow-lg animate-in fade-in slide-in-from-top-2 duration-200">
                                    <div className="container mx-auto p-8 grid grid-cols-4 gap-8">
                                        <div>
                                            <h4 className="font-bold mb-4 text-primary">{cat.name}</h4>
                                            <ul className="space-y-2">
                                                {cat.sub.map((s) => (
                                                    <li key={s}>
                                                        <Link href={`/shop?category=${s.toLowerCase()}`} className="text-muted-foreground hover:text-accent">
                                                            {s}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                        {/* Placeholder for images or featured items */}
                                        <div className="col-span-3 h-40 bg-secondary/30 rounded-lg flex items-center justify-center border-2 border-dashed border-primary/20">
                                            <span className="text-primary/50 font-medium">Featured {cat.name}</span>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-4">
                    <button className="p-2 hover:bg-muted rounded-full text-foreground/70 transition-colors">
                        <Search className="w-5 h-5" />
                    </button>
                    <Link href="/cart">
                        <button className="p-2 hover:bg-muted rounded-full text-foreground/70 relative">
                            <ShoppingCart className="w-5 h-5" />
                            <span className="absolute top-0 right-0 bg-accent text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                                0
                            </span>
                        </button>
                    </Link>
                    <Link href="/auth/signin">
                        <Button variant="outline" size="sm" className="hidden sm:flex gap-2">
                            <User className="w-4 h-4" /> Sign In
                        </Button>
                    </Link>
                    <button
                        className="md:hidden p-2"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <X /> : <Menu />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t p-4 space-y-4">
                    {categories.map((cat) => (
                        <div key={cat.name}>
                            <button className="flex items-center justify-between w-full font-bold py-2">
                                {cat.name} <ChevronDown className="w-4 h-4" />
                            </button>
                            <ul className="pl-4 space-y-2 py-2">
                                {cat.sub.map((s) => (
                                    <li key={s}>
                                        <Link href="#" className="text-muted-foreground">{s}</Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                    <hr />
                    <Button className="w-full">Sign In</Button>
                </div>
            )}
        </nav>
    );
}
