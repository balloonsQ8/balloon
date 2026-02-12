"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldCheck, Users, Grid, ShoppingBag, Settings, LogOut, MessageSquare, Ticket } from "lucide-react";
import { signOut } from "next-auth/react";

const links = [
    { name: "Overview", href: "/admin/dashboard", icon: ShieldCheck },
    { name: "Vendors", href: "/admin/vendors", icon: Users },
    { name: "Categories", href: "/admin/categories", icon: Grid },
    { name: "Listings", href: "/admin/listings", icon: ShoppingBag },
    { name: "Coupons", href: "/admin/coupons", icon: Ticket },
    { name: "Reviews", href: "/admin/reviews", icon: MessageSquare },
    { name: "Settings", href: "/admin/settings", icon: Settings },
];

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    return (
        <div className="flex min-h-screen bg-[#0F172A] text-white">
            {/* Sidebar */}
            <aside className="w-64 bg-[#1E293B] border-r border-white/5 hidden md:flex flex-col">
                <div className="p-6">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">A</div>
                        <span className="font-bold text-xl tracking-tight">admin<span className="text-primary font-black">panel</span></span>
                    </Link>
                </div>

                <nav className="flex-grow p-4 mt-4 space-y-2">
                    {links.map((link) => {
                        const Icon = link.icon;
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${isActive ? "bg-primary text-white shadow-lg shadow-primary/20" : "text-slate-400 hover:bg-white/5 hover:text-white"
                                    }`}
                            >
                                <Icon size={20} />
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-white/5">
                    <button
                        onClick={() => signOut({ callbackUrl: "/" })}
                        className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-slate-400 font-medium hover:bg-red-500/10 hover:text-red-500 transition-all"
                    >
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-8 bg-slate-900 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
