import { NextRequest, NextResponse } from 'next/server';
import { getCookie } from 'cookies-next';
import auth from '@/utils/api/auth';
export async function GET(
  req: NextRequest,
) {
  try {
    const jwt = await getCookie('session', { req });

    const data = await auth.authMe(jwt?.toString())

    return NextResponse.json({ ...data});
  } catch (error) {
    console.log('error', error);

    if (error instanceof Response && 'status' in error && 'statusText' in error) {
      if (error.status === 404) {
        return NextResponse.json({ error: error.statusText }, { status: 404 });
      } else if (error.status === 401) {
        return NextResponse.json({ error: error.statusText }, { status: 401 });
      }
    }
    return NextResponse.json({ error: "Invalid request" }, { status: 500 });
  }
}

export async function PATCH(
  req: NextRequest,
) {
  try {
    const jwt = await getCookie('session', { req });
    const request = await req.json() as { name: string, lastName:string, email: string, id: string };
    const data = await auth.updateUser({
      name: request?.name,
      lastName: request?.lastName,
      email: request?.email,
      id: request?.id,
    }, jwt?.toString() || '')

    return NextResponse.json({ ...data});
  } catch (error) {
    console.log('error', error);

    if (error instanceof Response && 'status' in error && 'statusText' in error) {
      if (error.status === 404) {
        return NextResponse.json({ error: error.statusText }, { status: 404 });
      } else if (error.status === 401) {
        return NextResponse.json({ error: error.statusText }, { status: 401 });
      }
    }
    return NextResponse.json({ error: "Invalid request" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
) {
  try {
    const jwt = await getCookie('session', { req });
    const request = await req.json() as { id: string };
    const data = await auth.deleteUser(request.id, jwt?.toString() || '')

    return NextResponse.json({ ...data});
  } catch (error) {
    console.log('error', error);

    if (error instanceof Response && 'status' in error && 'statusText' in error) {
      if (error.status === 404) {
        return NextResponse.json({ error: error.statusText }, { status: 404 });
      } else if (error.status === 401) {
        return NextResponse.json({ error: error.statusText }, { status: 401 });
      }
    }
    return NextResponse.json({ error: "Invalid request" }, { status: 500 });
  }
}
