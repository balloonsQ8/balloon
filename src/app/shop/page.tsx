import { ProductCard } from "@/components/shop/ProductCard";
import { Filters } from "@/components/shop/Filters";
import { Suspense } from "react";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function ShopPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const params = await searchParams;
    const type = (params.type as string) || "all";
    const category = params.category as string;
    const q = params.q as string;

    const products = type === "service" ? [] : await prisma.product.findMany({
        where: {
            ...(category && { category: { slug: category } }),
            ...(q && { title: { contains: q } }),
        },
        include: { vendor: true, category: true },
        take: 20,
    });

    const services = type === "product" ? [] : await prisma.service.findMany({
        where: {
            ...(category && { category: { slug: category } }),
            ...(q && { title: { contains: q } }),
        },
        include: { vendor: true, category: true },
        take: 20,
    });

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="flex flex-col md:flex-row gap-8">
                <aside className="w-full md:w-64 shrink-0">
                    <Suspense fallback={<div>Loading filters...</div>}>
                        <Filters />
                    </Suspense>
                </aside>

                <main className="flex-grow space-y-8">
                    <div className="flex justify-between items-center">
                        <h1 className="text-3xl font-black">
                            {type === "product" ? "Toys" : type === "service" ? "Services" : "All Items"}
                        </h1>
                        <p className="text-muted-foreground">Showing {products.length + services.length} results</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products.map((p) => (
                            <ProductCard key={p.id} item={p} type="product" />
                        ))}
                        {services.map((s) => (
                            <ProductCard key={s.id} item={s} type="service" />
                        ))}
                    </div>

                    {products.length === 0 && services.length === 0 && (
                        <div className="h-96 flex flex-col items-center justify-center bg-muted/20 rounded-3xl border-2 border-dashed border-muted italic">
                            No items found matching your filters.
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
