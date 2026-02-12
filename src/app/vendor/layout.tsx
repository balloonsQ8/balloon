"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Calendar, Settings, TrendingUp, LogOut } from "lucide-react";
import { signOut } from "next-auth/react";

const links = [
    { name: "Dashboard", href: "/vendor/dashboard", icon: LayoutDashboard },
    { name: "Products", href: "/vendor/products", icon: Package },
    { name: "Services", href: "/vendor/services", icon: Calendar },
    { name: "Orders", href: "/vendor/orders", icon: TrendingUp },
    { name: "Settings", href: "/vendor/settings", icon: Settings },
];

export default function VendorLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    return (
        <div className="flex min-h-screen bg-muted/30">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r hidden md:flex flex-col">
                <div className="p-6">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white font-bold">V</div>
                        <span className="font-bold text-xl tracking-tight text-primary">vendor<span className="text-accent">hub</span></span>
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
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${isActive ? "bg-primary text-white shadow-lg" : "text-muted-foreground hover:bg-muted"
                                    }`}
                            >
                                <Icon size={20} />
                                {link.name}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t">
                    <button
                        onClick={() => signOut({ callbackUrl: "/" })}
                        className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-red-500 font-medium hover:bg-red-50 transition-all"
                    >
                        <LogOut size={20} />
                        Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-grow p-8">
                {children}
            </main>
        </div>
    );
}
