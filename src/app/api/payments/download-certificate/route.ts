"use server";

import payment from "@/utils/api/payment";
// app/api/checkout/route.ts (App Router)
import { NextRequest, NextResponse } from "next/server";
import { getCookie } from 'cookies-next';

export async function POST(req: NextRequest) {

  try {
      const jwt = await getCookie('session', { req });
      const body = await req.json();
      const { paymentId, offset } = body;

      const response = await payment.downloadCertificate(paymentId, offset, jwt as string);
      return new Response(response, {
        headers: {
          'Content-Type': 'application/pdf',
          'Content-Disposition': `attachment; filename="certification-${paymentId}.pdf"`,
        },
      });
  } catch (error) {
      console.log('error', error);
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
