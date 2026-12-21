import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { opts } from '../../auth/[...nextauth]/route';

export async function POST(request: NextRequest) {
  const session = await getServerSession(opts);
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const token = process.env.API_TOKEN;
  if (!token) {
    console.error('API_TOKEN is not set');
    return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
  }

  try {
    const { tempPath } = await request.json();
    if (typeof tempPath !== 'string' || !tempPath.startsWith('/api/uploads/')) {
      return NextResponse.json({ error: 'Invalid tempPath' }, { status: 400 });
    }

    const base = (process.env.PUBLIC_ORIGIN || request.nextUrl.origin).replace(/\/$/, '');
    const res = await fetch('https://cdn.hackclub.com/api/v3/new', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify([`${base}${tempPath}`]),
    });

    if (!res.ok) {
      console.error('CDN ingest failed', res.status, await res.text());
      return NextResponse.json({ error: 'CDN ingest failed' }, { status: 502 });
    }

    const data = await res.json();
    return NextResponse.json({ deployedUrl: data?.files?.[0]?.deployedUrl });
  } catch (e) {
    console.error('Ingest error', e);
    return NextResponse.json({ error: 'Ingest error' }, { status: 500 });
  }
}
