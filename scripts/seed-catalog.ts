import { PrismaClient, ProductType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('Seeding catalog...');

    // 1. Ensure Vendors
    const vendorData = [
        { name: 'ToyJoy Store', slug: 'toyjoy-store', email: 'toyjoy@test.com' },
        { name: 'PartyPoppers', slug: 'partypoppers', email: 'party@test.com' }
    ];

    const vendors = [];
    for (const v of vendorData) {
        let vendor = await prisma.vendor.findUnique({ where: { slug: v.slug } });
        if (!vendor) {
            // Create user for vendor first
            const user = await prisma.user.upsert({
                where: { email: v.email },
                update: {},
                create: {
                    email: v.email,
                    name: v.name,
                    password: 'password_hash', // In reality, hashed
                    role: 'VENDOR'
                }
            });

            vendor = await prisma.vendor.create({
                data: {
                    name: v.name,
                    slug: v.slug,
                    contactEmail: v.email,
                    userId: user.id
                }
            });
            console.log(`Created vendor: ${v.name}`);
        }
        vendors.push(vendor);
    }

    // 2. Ensure Categories
    const categoriesData = [
        { name: 'Toys', slug: 'toys' },
        { name: 'Party Supplies', slug: 'party-supplies' },
        { name: 'Costumes', slug: 'costumes' },
        // Balloons already seeded, but ensures it exists
        { name: 'Balloons', slug: 'balloons' }
    ];

    const categories: Record<string, string> = {};
    for (const c of categoriesData) {
        const category = await prisma.category.upsert({
            where: { slug: c.slug },
            update: {},
            create: { name: c.name, slug: c.slug }
        });
        categories[c.slug] = category.id;
        console.log(`Ensured category: ${c.name}`);
    }

    // 3. Create Products
    const productsData = [
        {
            title: 'LEGO Classic Creative Brick Box',
            description: 'Inspire open-ended creativity with this tub of colorful bricks.',
            price: 12.500,
            type: ProductType.STANDARD,
            slug: 'lego-classic',
            vendorSlug: 'toyjoy-store',
            categorySlug: 'toys',
            images: JSON.stringify(['https://images.unsplash.com/photo-1585366119957-e9730b6d0f60?auto=format&fit=crop&q=80&w=600'])
        },
        {
            title: 'Barbie Dreamhouse Playset',
            description: 'The ultimate dollhouse experience with lights and sounds.',
            price: 45.000,
            type: ProductType.STANDARD,
            slug: 'barbie-dreamhouse',
            vendorSlug: 'toyjoy-store',
            categorySlug: 'toys',
            images: JSON.stringify(['https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&q=80&w=600'])
        },
        {
            title: 'Party Hats (10 Pack)',
            description: 'Colorful cone hats for parties.',
            price: 1.250,
            type: ProductType.STANDARD,
            slug: 'party-hats',
            vendorSlug: 'partypoppers',
            categorySlug: 'party-supplies',
            images: JSON.stringify(['https://images.unsplash.com/photo-1530103862676-de3c9a59af38?auto=format&fit=crop&q=80&w=600'])
        },
        {
            title: 'Paper Plates (50 Pack)',
            description: 'Durable disposable plates for easy cleanup.',
            price: 3.000,
            type: ProductType.STANDARD,
            slug: 'paper-plates',
            vendorSlug: 'partypoppers',
            categorySlug: 'party-supplies',
            images: JSON.stringify(['https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&q=80&w=600'])
        }
    ];

    for (const p of productsData) {
        const vendor = vendors.find(v => v.slug === p.vendorSlug);
        if (!vendor) continue;

        await prisma.product.upsert({
            where: { sku: p.slug }, // Using slug as SKU for simplicity here
            update: {},
            create: {
                title: p.title,
                description: p.description,
                price: p.price,
                type: p.type,
                sku: p.slug,
                stock: 50,
                vendorId: vendor.id,
                categoryId: categories[p.categorySlug],
                images: p.images
            }
        });
        console.log(`Ensured product: ${p.title}`);
    }

    console.log('Catalog seeding complete.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
