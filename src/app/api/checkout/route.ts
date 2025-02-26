"use server";

// app/api/checkout/route.ts (App Router)
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    console.log("ENTRE");

    try {
        console.log('req', req)
        const body = await req.json();
        console.log("Received data:", body);
        return NextResponse.json({ message: "Checkout successful" });
    } catch (error) {
        console.log('error', error);
        return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }
}
