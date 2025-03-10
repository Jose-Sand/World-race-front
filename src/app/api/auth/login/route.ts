import { NextResponse } from 'next/server';
import { serialize } from 'cookie';
import auth from '@/utils/api/auth';
export async function POST(
  req: Request,
) {
  try {
    const request = await req.json() as { email: string, password: string };
    const data = await auth.signIn({ email: request?.email, password: request?.password })

    const cookie = serialize('session', data.token, {
      httpOnly: false,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24 * 7, // One week
      path: '/',
    })
    return NextResponse.json({ message: "Login successful" }, { headers: { 'Set-Cookie': cookie } });
  } catch (error) {
    console.log('error', error);

    if (error instanceof Response && 'status' in error && 'statusText' in error) {
      if (error.status === 404) {
        const dataError = await error.json();
        return NextResponse.json({ error: dataError }, { status: 404 });
      } else if (error.status === 401) {
        console.log('error', error);
        const dataError = await error.json();
        return NextResponse.json({ error: dataError }, { status: 401 });
      }
    }
    return NextResponse.json({ error: "Invalid request" }, { status: 500 });
  }
}
