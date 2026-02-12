import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { Star, Truck, ShieldCheck } from "lucide-react";
import { ProductActions } from "@/components/shop/ProductActions";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ProductDetailPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const product = await prisma.product.findUnique({
        where: { id },
        include: {
            vendor: true,
            category: true,
            reviews: { include: { user: true } },
            balloonDetail: {
                include: {
                    inflationOptions: true
                }
            }
        },
    });

    if (!product) notFound();

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="grid lg:grid-cols-2 gap-16">
                <div className="space-y-6">
                    <div className="aspect-square bg-muted rounded-3xl overflow-hidden relative">
                        <div className="w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${product.images?.[0] || 'https://placehold.co/600'})` }} />
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map(idx => (
                            <div key={idx} className="aspect-square bg-muted rounded-2xl border-2 border-transparent hover:border-primary transition-all cursor-pointer" />
                        ))}
                    </div>
                </div>

                <div className="space-y-8">
                    <div className="space-y-2">
                        <Link href={`/shop?category=${product.category.slug}`} className="text-primary font-bold hover:underline">
                            {product.category.name}
                        </Link>
                        <h1 className="text-5xl font-black">{product.title}</h1>
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-1 text-primary">
                                <Star className="w-5 h-5 fill-primary" />
                                <span className="font-bold">4.8</span>
                            </div>
                            <span className="text-muted-foreground text-sm">(24 reviews)</span>
                        </div>
                    </div>

                    <div className="flex items-end gap-3">
                        <span className="text-4xl font-black text-primary">{Number(product.price).toFixed(3)} KWD</span>
                        <span className="text-xl text-muted-foreground line-through mb-1">{(Number(product.price) * 1.2).toFixed(3)}{" "}KWD</span>
                    </div>

                    <p className="text-xl text-muted-foreground leading-relaxed">
                        {product.description}
                    </p>

                    <ProductActions product={product} />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8 border-t border-muted">
                        <div className="flex items-center gap-4">
                            <Truck className="text-primary" />
                            <div>
                                <p className="font-bold">Fast Delivery</p>
                                <p className="text-sm text-muted-foreground">Within 24-48 hours</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <ShieldCheck className="text-primary" />
                            <div>
                                <p className="font-bold">Original Products</p>
                                <p className="text-sm text-muted-foreground">Certified vendor</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
