"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { motion } from "framer-motion";
import { User, Store } from "lucide-react";

export default function SignUpPage() {
    const router = useRouter();

    const [role, setRole] = useState<"CUSTOMER" | "VENDOR">("CUSTOMER");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password, role }),
            });

            if (res.ok) {
                router.push("/auth/signin?message=Account created successfully");
            } else {
                const data = await res.json();
                setError(data.message || "Failed to create account");
            }
        } catch (err) {
            setError("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-muted/30 px-4 py-12">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-xl w-full bg-white p-10 rounded-3xl shadow-xl border border-primary/10"
            >
                <div className="text-center space-y-2 mb-8">
                    <h1 className="text-3xl font-black text-primary">Join Balloonat!</h1>
                    <p className="text-muted-foreground">Create an account to start shopping or selling</p>
                </div>

                <div className="flex gap-4 mb-8">
                    <button
                        onClick={() => setRole("CUSTOMER")}
                        className={`flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${role === "CUSTOMER" ? "border-primary bg-primary/5" : "border-muted"
                            }`}
                    >
                        <User className={role === "CUSTOMER" ? "text-primary" : "text-muted-foreground"} />
                        <span className={`font-bold ${role === "CUSTOMER" ? "text-primary" : "text-muted-foreground"}`}>Customer</span>
                    </button>
                    <button
                        onClick={() => setRole("VENDOR")}
                        className={`flex-1 p-4 rounded-2xl border-2 transition-all flex flex-col items-center gap-2 ${role === "VENDOR" ? "border-accent bg-accent/5" : "border-muted"
                            }`}
                    >
                        <Store className={role === "VENDOR" ? "text-accent" : "text-muted-foreground"} />
                        <span className={`font-bold ${role === "VENDOR" ? "text-accent" : "text-muted-foreground"}`}>Vendor</span>
                    </button>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-4 rounded-xl text-sm mb-6 border border-red-100 italic">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-muted-foreground ml-1">Full Name</label>
                        <input
                            type="text"
                            required
                            className="w-full px-5 py-3 rounded-2xl bg-muted/50 border border-transparent focus:border-primary focus:bg-white transition-all outline-none"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-muted-foreground ml-1">Email Address</label>
                        <input
                            type="email"
                            required
                            className="w-full px-5 py-3 rounded-2xl bg-muted/50 border border-transparent focus:border-primary focus:bg-white transition-all outline-none"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-muted-foreground ml-1">Password</label>
                        <input
                            type="password"
                            required
                            className="w-full px-5 py-3 rounded-2xl bg-muted/50 border border-transparent focus:border-primary focus:bg-white transition-all outline-none"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <Button
                        className={`w-full py-4 rounded-2xl font-bold shadow-lg ${role === "CUSTOMER" ? "bg-primary shadow-primary/20" : "bg-accent shadow-accent/20"
                            }`}
                        disabled={loading}
                    >
                        {loading ? "Creating account..." : `Sign Up as ${role === "CUSTOMER" ? "Customer" : "Vendor"}`}
                    </Button>
                </form>

                <div className="mt-8 text-center text-sm text-muted-foreground">
                    Already have an account?{" "}
                    <Link href="/auth/signin" className="text-primary font-bold hover:underline">
                        Sign In
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
