import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
import { BookingClient } from "@/components/services/BookingClient";
import { Star, Clock, MapPin, Users } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ServiceDetailPage({
    params,
}: {
    params: { id: string };
}) {
    const service = await prisma.service.findUnique({
        where: { id: params.id },
        include: {
            vendor: true,
            category: true,
            availability: true,
            reviews: { include: { user: true } },
        },
    });

    if (!service) notFound();

    return (
        <div className="container mx-auto px-4 py-12">
            <div className="grid lg:grid-cols-2 gap-16">
                <div className="space-y-8">
                    <div className="aspect-video bg-muted rounded-3xl overflow-hidden relative">
                        <div className="absolute inset-0 flex items-center justify-center text-muted-foreground italic">
                            [Service Image Placeholder]
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-primary font-bold">
                            <Star className="w-5 h-5 fill-primary" />
                            <span>4.9 (12 reviews)</span>
                        </div>
                        <h1 className="text-4xl font-black">{service.title}</h1>
                        <p className="text-xl text-muted-foreground leading-relaxed">
                            {service.description}
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 p-4 bg-secondary/30 rounded-2xl">
                            <Clock className="text-primary" />
                            <div>
                                <p className="text-xs text-muted-foreground">Duration</p>
                                <p className="font-bold">{service.duration} mins</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-4 bg-secondary/30 rounded-2xl">
                            <Users className="text-primary" />
                            <div>
                                <p className="text-xs text-muted-foreground">Capacity</p>
                                <p className="font-bold">{service.capacityPerSlot} per slot</p>
                            </div>
                        </div>
                        {service.serviceArea && (
                            <div className="col-span-2 flex items-center gap-3 p-4 bg-secondary/30 rounded-2xl">
                                <MapPin className="text-primary" />
                                <div>
                                    <p className="text-xs text-muted-foreground">Service Area</p>
                                    <p className="font-bold">{service.serviceArea}</p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div>
                    <BookingClient service={service} />
                </div>
            </div>
        </div>
    );
}
