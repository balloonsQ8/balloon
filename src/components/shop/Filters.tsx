"use client";

import { useRouter, useSearchParams } from "next/navigation";

export function Filters() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const currentCategory = searchParams.get("category") || "";
    const currentType = searchParams.get("type") || "all";

    const updateFilter = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value === "all" || value === "") {
            params.delete(key);
        } else {
            params.set(key, value);
        }
        router.push(`/shop?${params.toString()}`);
    };

    return (
        <div className="space-y-8 sticky top-24">
            <div>
                <h3 className="font-black text-lg mb-4">Item Type</h3>
                <div className="space-y-2">
                    {["All", "Product", "Service"].map((t) => (
                        <label key={t} className="flex items-center gap-2 cursor-pointer group">
                            <input
                                type="radio"
                                name="type"
                                checked={currentType === t.toLowerCase() || (t === "All" && currentType === "all")}
                                onChange={() => updateFilter("type", t.toLowerCase())}
                                className="text-primary focus:ring-primary"
                            />
                            <span className="text-muted-foreground group-hover:text-primary transition-colors">{t}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="font-black text-lg mb-4">Categories</h3>
                <div className="space-y-2">
                    {["Action Figures", "Educational", "Dolls", "Party Planning", "Face Painting"].map((c) => (
                        <label key={c} className="flex items-center gap-2 cursor-pointer group">
                            <input
                                type="checkbox"
                                checked={currentCategory === c.toLowerCase().replace(/ /g, "-")}
                                onChange={() => updateFilter("category", c.toLowerCase().replace(/ /g, "-"))}
                                className="rounded text-primary focus:ring-primary"
                            />
                            <span className="text-muted-foreground group-hover:text-primary transition-colors">{c}</span>
                        </label>
                    ))}
                </div>
            </div>

            <div className="p-6 bg-primary/5 rounded-3xl border border-primary/10">
                <h4 className="font-bold text-primary mb-2 text-sm">Need help?</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                    Our support team is online 24/7 to help you find the perfect gift!
                </p>
            </div>
        </div>
    );
}
