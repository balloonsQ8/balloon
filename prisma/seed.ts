import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
    const hashedPassword = await bcrypt.hash('Password123!', 10);

    // 1. Admin
    await prisma.user.upsert({
        where: { email: 'admin@balloonat.com' },
        update: {},
        create: {
            email: 'admin@balloonat.com',
            name: 'Super Admin',
            password: hashedPassword,
            role: "ADMIN",
        },
    });

    // 2. Categories
    await prisma.category.create({
        data: {
            name: 'Toys',
            slug: 'toys',
            children: {
                create: [
                    { name: 'Action Figures', slug: 'action-figures' },
                    { name: 'Educational', slug: 'educational' },
                    { name: 'Dolls', slug: 'dolls' },
                ],
            },
        },
    });

    await prisma.category.create({
        data: {
            name: 'Services',
            slug: 'services',
            children: {
                create: [
                    { name: 'Party Planning', slug: 'party-planning' },
                    { name: 'Face Painting', slug: 'face-painting' },
                    { name: 'Magician', slug: 'magician' },
                ],
            },
        },
    });

    const subCats = await prisma.category.findMany({
        where: { parentId: { not: null } },
    });

    // 3. Approved Vendors
    const vendor1User = await prisma.user.create({
        data: {
            email: 'vendor1@example.com',
            name: 'Toy Kingdom',
            password: hashedPassword,
            role: "VENDOR",
        },
    });

    const vendor1 = await prisma.vendor.create({
        data: {
            name: 'Toy Kingdom',
            slug: 'toy-kingdom',
            contactEmail: 'contact@toykingdom.com',
            status: "APPROVED",
            userId: vendor1User.id,
        },
    });

    const vendor2User = await prisma.user.create({
        data: {
            email: 'vendor2@example.com',
            name: 'Magic Kids',
            password: hashedPassword,
            role: "VENDOR",
        },
    });

    const vendor2 = await prisma.vendor.create({
        data: {
            name: 'Magic Kids',
            slug: 'magic-kids',
            contactEmail: 'contact@magickids.com',
            status: "APPROVED",
            userId: vendor2User.id,
        },
    });

    // 4. Products (30)
    for (let i = 1; i <= 30; i++) {
        const cat = subCats[Math.floor(Math.random() * 3)];
        await prisma.product.create({
            data: {
                title: `Toy Product ${i}`,
                description: `High quality toy for kids - Version ${i}`,
                price: 10 + i,
                stock: 50,
                sku: `TOY-${i}`,
                images: JSON.stringify(['https://images.unsplash.com/photo-1532330393533-443990a51d10?w=500&auto=format']),
                vendorId: i % 2 === 0 ? vendor1.id : vendor2.id,
                categoryId: cat.id,
                ageRange: '3-8 years',
                brand: 'Balloonat',
            },
        });
    }

    // 5. Services (10)
    for (let i = 1; i <= 10; i++) {
        const cat = subCats[3 + Math.floor(Math.random() * 3)];
        await prisma.service.create({
            data: {
                title: `Service ${i}`,
                description: `Amazing kids service - Version ${i}`,
                basePrice: 50 + i,
                duration: 60,
                capacityPerSlot: 1,
                vendorId: i % 2 === 0 ? vendor1.id : vendor2.id,
                categoryId: cat.id,
                availability: {
                    create: [
                        { dayOfWeek: 0, startTime: '09:00', endTime: '17:00' },
                        { dayOfWeek: 1, startTime: '09:00', endTime: '17:00' },
                        { dayOfWeek: 6, startTime: '10:00', endTime: '20:00' },
                    ],
                },
            },
        });
    }

    // 6. Coupons
    await prisma.coupon.createMany({
        data: [
            { code: 'WELCOME10', discount: 10, type: "PERCENTAGE", minCartAmount: 20 },
            { code: 'SAVE5KWD', discount: 5, type: "FIXED", minCartAmount: 50 },
        ],
    });

    console.log('Seed completed successfully');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
