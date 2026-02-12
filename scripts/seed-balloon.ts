import { PrismaClient, ProductType } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    let vendor = await prisma.vendor.findFirst();
    let category = await prisma.category.findFirst();

    if (!vendor) {
        console.log('No vendor found. Creating one...');
        const user = await prisma.user.create({
            data: {
                email: `vendor-${Date.now()}@test.com`,
                password: 'password',
                name: 'Vendor',
                role: 'VENDOR'
            }
        });

        vendor = await prisma.vendor.create({
            data: {
                name: 'Test Vendor',
                slug: `test-vendor-${Date.now()}`,
                contactEmail: user.email,
                userId: user.id
            }
        });
    }

    if (!category) {
        console.log('No category found. Creating one...');
        category = await prisma.category.create({
            data: {
                name: 'Balloons',
                slug: 'balloons'
            }
        });
    }

    const product = await prisma.product.create({
        data: {
            title: 'Happy Birthday Metallic Balloon',
            description: '18-inch metallic balloon, perfect for birthdays.',
            price: 1.500,
            stock: 100,
            type: ProductType.BALLOON,
            vendorId: vendor.id,
            categoryId: category.id,
            balloonDetail: {
                create: {
                    isFragile: true,
                    inflationLeadTime: 60, // 1 hour
                    inflationOptions: {
                        create: [
                            { name: 'Flat (Uninflated)', price: 0, isHelium: false },
                            { name: 'Helium Inflated', price: 2.000, isHelium: true },
                        ]
                    }
                }
            }
        }
    });

    console.log('Created balloon product:', product.id);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
