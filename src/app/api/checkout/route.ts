"use server";

import { createCheckout } from "@/utils/checkout";
// app/api/checkout/route.ts (App Router)
import { NextRequest, NextResponse } from "next/server";
import { getCookie } from 'cookies-next';

export async function POST(req: NextRequest) {

    try {
        const jwt = await getCookie('session', { req });
        const body = await req.json();
        const { country, amount } = body;

        const session = await createCheckout({ country, amount }, jwt);
        //@ts-expect-error hoc
        return NextResponse.json({ message: "Checkout successful", ...session });
    } catch (error) {
        console.log('error', error);
        return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }
}
