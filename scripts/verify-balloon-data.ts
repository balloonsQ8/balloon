import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    const product = await prisma.product.findFirst({
        where: { type: 'BALLOON' },
        include: {
            balloonDetail: {
                include: {
                    inflationOptions: true
                }
            }
        }
    });

    if (!product) {
        console.log('No balloon product found.');
        return;
    }

    console.log('Product:', product.title);
    console.log('Balloon Details:', product.balloonDetail);
    console.log('Options:', product.balloonDetail?.inflationOptions);
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
