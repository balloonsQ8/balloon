import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import { TrendingUp, ShoppingBag, Calendar, Users, ArrowUpRight } from "lucide-react";

export default async function VendorDashboard() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "VENDOR") {
        redirect("/auth/signin");
    }

    const vendor = await prisma.vendor.findUnique({
        where: { userId: session.user.id },
        include: {
            products: true,
            services: true,
            orders: { take: 5, orderBy: { createdAt: 'desc' } },
        },
    });

    if (!vendor) redirect("/");

    const stats = [
        { title: "Total Sales", value: "1,250.000 KWD", icon: TrendingUp, color: "text-green-500", bg: "bg-green-50" },
        { title: "Active Orders", value: "12", icon: ShoppingBag, color: "text-blue-500", bg: "bg-blue-50" },
        { title: "Upcoming Bookings", value: "8", icon: Calendar, color: "text-pink-500", bg: "bg-pink-50" },
        { title: "Total Customers", value: "145", icon: Users, color: "text-purple-500", bg: "bg-purple-50" },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-black">Welcome, {vendor.name}!</h1>
                <p className="text-muted-foreground">Here's what's happening with your shop today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.title} className="bg-white p-6 rounded-3xl shadow-sm border border-muted hover:shadow-md transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}>
                                    <Icon size={24} />
                                </div>
                                <button className="text-muted-foreground hover:text-primary"><ArrowUpRight size={20} /></button>
                            </div>
                            <p className="text-sm font-bold text-muted-foreground">{stat.title}</p>
                            <h3 className="text-2xl font-black mt-1">{stat.value}</h3>
                        </div>
                    );
                })}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-3xl border border-muted shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold">Recent Orders</h2>
                        <button className="text-sm text-primary font-bold hover:underline">View All</button>
                    </div>
                    <div className="space-y-4">
                        {vendor.orders.length > 0 ? vendor.orders.map((order) => (
                            <div key={order.id} className="flex items-center justify-between p-4 bg-muted/20 rounded-2xl">
                                <div>
                                    <p className="font-bold text-sm">#ORD-{order.id.slice(-6).toUpperCase()}</p>
                                    <p className="text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-primary">{Number(order.totalAmount).toFixed(3)} KWD</p>
                                    <span className="text-[10px] bg-blue-100 text-blue-700 font-black px-2 py-0.5 rounded uppercase">{order.status}</span>
                                </div>
                            </div>
                        )) : (
                            <p className="text-center text-muted-foreground italic py-8">No recent orders.</p>
                        )}
                    </div>
                </div>

                <div className="bg-white p-8 rounded-3xl border border-muted shadow-sm">
                    <h2 className="text-xl font-bold mb-6">Inventory Status</h2>
                    <div className="space-y-6">
                        {vendor.products.slice(0, 5).map((p) => (
                            <div key={p.id} className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="font-medium">{p.title}</span>
                                    <span className={`font-bold ${p.stock < 10 ? 'text-red-500' : 'text-green-500'}`}>{p.stock} left</span>
                                </div>
                                <div className="h-2 bg-muted rounded-full overflow-hidden">
                                    <div
                                        className={`h-full ${p.stock < 10 ? 'bg-red-500' : 'bg-primary'}`}
                                        style={{ width: `${Math.min(p.stock, 100)}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
