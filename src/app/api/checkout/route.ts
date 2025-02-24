"use client";

// app/api/checkout/route.ts (App Router)
import { NextResponse } from "next/server";

export async function POST(req: Request) {

    console.log("ENTRE");
    
    try {
        const body = await req.json();
        console.log("Received data:", body);
        return NextResponse.json({ message: "Checkout successful" });
    } catch (error) {
        return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }
}
