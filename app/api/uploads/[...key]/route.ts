import { NextRequest } from 'next/server';
import { cache } from '@/lib/cache';

export async function GET(_req: NextRequest, { params }: { params: Promise<{ key: string[] }> }) {
  const key = decodeURIComponent((await params).key.join('/'));
  try {
    const buf = await cache.getBuffer(key);
    if (!buf) {
      return new Response('Not Found', { status: 404 });
    }
    const meta = await cache.hgetall(`${key}:meta`);
    const mime = meta?.mime || 'application/octet-stream';
    return new Response(new Uint8Array(buf), {
      status: 200,
      headers: {
        'Content-Type': mime,
        'Cache-Control': 'public, max-age=60',
      },
    });
  } catch {
    return new Response('Error', { status: 500 });
  }
}
