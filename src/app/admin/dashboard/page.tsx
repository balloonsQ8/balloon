import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import { TrendingUp, Users, ShoppingBag, Store, AlertCircle } from "lucide-react";

export default async function AdminDashboard() {
    const session = await getServerSession(authOptions);

    if (!session || session.user.role !== "ADMIN") {
        redirect("/auth/signin");
    }

    const vendorsPending = await prisma.vendor.count({ where: { status: 'PENDING' } });
    const totalVendors = await prisma.vendor.count();
    const totalProducts = await prisma.product.count();
    const totalServices = await prisma.service.count();

    const stats = [
        { title: "GMV (Monthly)", value: "14,500 KWD", icon: TrendingUp, color: "text-emerald-400", bg: "bg-emerald-500/10" },
        { title: "Active Vendors", value: totalVendors.toString(), icon: Store, color: "text-blue-400", bg: "bg-blue-500/10" },
        { title: "Total Listings", value: (totalProducts + totalServices).toString(), icon: ShoppingBag, color: "text-orange-400", bg: "bg-orange-500/10" },
        { title: "Pending Approvals", value: vendorsPending.toString(), icon: AlertCircle, color: "text-red-400", bg: "bg-red-500/10" },
    ];

    return (
        <div className="space-y-12">
            <div>
                <h1 className="text-4xl font-black mb-2">Platform Overview</h1>
                <p className="text-slate-400">Monitor and manage the balloonat marketplace.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <div key={stat.title} className="bg-slate-800/50 p-6 rounded-3xl border border-white/5 hover:bg-slate-800 transition-all">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`${stat.bg} ${stat.color} p-3 rounded-2xl`}>
                                    <Icon size={24} />
                                </div>
                            </div>
                            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">{stat.title}</p>
                            <h3 className="text-3xl font-black mt-2">{stat.value}</h3>
                        </div>
                    );
                })}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                <div className="bg-slate-800/50 p-8 rounded-3xl border border-white/5">
                    <div className="flex justify-between items-center mb-8">
                        <h2 className="text-xl font-bold">Recent Vendor Submissions</h2>
                        <button className="text-sm text-primary font-bold hover:underline">Review All</button>
                    </div>
                    <div className="space-y-4">
                        {vendorsPending > 0 ? (
                            <p className="text-slate-300">Loading pending vendors...</p>
                        ) : (
                            <div className="text-center py-12 text-slate-500 space-y-3">
                                <AlertCircle className="mx-auto w-10 h-10 opacity-20" />
                                <p className="italic">All clear! No pending vendor approvals.</p>
                            </div>
                        )}
                    </div>
                </div>

                <div className="bg-slate-800/50 p-8 rounded-3xl border border-white/5">
                    <h2 className="text-xl font-bold mb-8">System Health</h2>
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <span className="text-slate-400">Database Connection</span>
                            <span className="flex items-center gap-2 text-emerald-400 font-bold"><div className="w-2 h-2 rounded-full bg-emerald-400" /> Operational</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-slate-400">Payment Gateway (Mock)</span>
                            <span className="flex items-center gap-2 text-emerald-400 font-bold"><div className="w-2 h-2 rounded-full bg-emerald-400" /> Operational</span>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-slate-400">Email Server (Dev SMTP)</span>
                            <span className="flex items-center gap-2 text-emerald-400 font-bold"><div className="w-2 h-2 rounded-full bg-emerald-400" /> Operational</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
