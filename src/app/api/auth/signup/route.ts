import { NextResponse } from "next/server";
import bcrypt from "bcrypt";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
    try {
        const { name, email, password, role } = await req.json();

        if (!name || !email || !password || !role) {
            return NextResponse.json(
                { message: "Missing required fields" },
                { status: 400 }
            );
        }

        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return NextResponse.json(
                { message: "User already exists" },
                { status: 400 }
            );
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: role as string,
            },
        });

        // If vendor, create a pending vendor profile
        if (role === "VENDOR") {
            await prisma.vendor.create({
                data: {
                    name: `${name}'s Shop`,
                    slug: name.toLowerCase().replace(/ /g, "-") + "-" + Date.now(),
                    contactEmail: email,
                    userId: user.id,
                },
            });
        }

        return NextResponse.json(
            { message: "User created successfully" },
            { status: 201 }
        );
    } catch (err) {
        console.error(err);
        return NextResponse.json(
            { message: "Server error" },
            { status: 500 }
        );
    }
}
