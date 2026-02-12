import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const product = await prisma.product.findFirst({
        where: { title: 'Happy Birthday Metallic Balloon' },
        select: { id: true }
    });
    console.log('Balloon ID:', product?.id);
}

main()
    .catch(console.error)
    .finally(() => prisma.$disconnect());
