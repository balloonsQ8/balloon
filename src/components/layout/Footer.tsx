import Link from "next/link";

export function Footer() {
    return (
        <footer className="bg-muted py-12 border-t">
            <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="space-y-4">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center text-white font-bold text-sm">
                            B
                        </div>
                        <span className="font-bold text-lg tracking-tight text-primary">
                            balloonat<span className="text-accent">.</span>
                        </span>
                    </Link>
                    <p className="text-sm text-muted-foreground">
                        The ultimate marketplace for kids in Kuwait. Toys, services, and smiles!
                    </p>
                </div>

                <div>
                    <h4 className="font-bold mb-4">Shop</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><Link href="/shop?type=product">All Toys</Link></li>
                        <li><Link href="/shop?type=service">All Services</Link></li>
                        <li><Link href="/vendors">Featured Shops</Link></li>
                        <li><Link href="/deals">Deals & Coupons</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4">Support</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><Link href="/faq">FAQ</Link></li>
                        <li><Link href="/shipping">Shipping Info</Link></li>
                        <li><Link href="/returns">Returns</Link></li>
                        <li><Link href="/contact">Contact Us</Link></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-4">Vendor</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li><Link href="/auth/signup?role=vendor">Join as Vendor</Link></li>
                        <li><Link href="/vendor/dashboard">Vendor Portal</Link></li>
                        <li><Link href="/docs/vendor">Vendor Success</Link></li>
                    </ul>
                </div>
            </div>
            <div className="container mx-auto px-4 mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
                © {new Date().getFullYear()} balloonat-balloon@. All rights reserved. Made for kids with ❤️
            </div>
        </footer>
    );
}
