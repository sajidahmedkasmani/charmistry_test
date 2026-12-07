import { NextRequest } from 'next/server';
import fs from 'fs';
import path from 'path';
import { Readable } from 'stream';
import { UPLOAD_DIR, MEDIA_CONTENT_TYPES } from '@/lib/uploads';

export const runtime = 'nodejs';

export async function GET(req: NextRequest, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  if (path.basename(name) !== name) return new Response('Bad request', { status: 400 });

  const type = MEDIA_CONTENT_TYPES[path.extname(name).toLowerCase()];
  if (!type) return new Response('Not found', { status: 404 });

  const file = path.join(UPLOAD_DIR, name);
  let size: number;
  try {
    size = (await fs.promises.stat(file)).size;
  } catch {
    return new Response('Not found', { status: 404 });
  }

  const headers: Record<string, string> = {
    'Content-Type': type,
    'X-Content-Type-Options': 'nosniff',
    'Accept-Ranges': 'bytes',
    // file names are unique (timestamp + random), so they can be cached forever
    'Cache-Control': 'public, max-age=31536000, immutable',
  };
  if (type === 'image/svg+xml') {
    headers['Content-Security-Policy'] = "default-src 'none'; style-src 'unsafe-inline'; sandbox";
  }

  const range = req.headers.get('range');
  if (range) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (!m) return new Response('Bad range', { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    let start = m[1] ? parseInt(m[1], 10) : 0;
    let end = m[2] ? parseInt(m[2], 10) : size - 1;
    if (!m[1] && m[2]) {
      start = Math.max(0, size - parseInt(m[2], 10)); // suffix range: last N bytes
      end = size - 1;
    }
    end = Math.min(end, size - 1);
    if (start > end || start >= size) {
      return new Response('Bad range', { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
    }
    const stream = fs.createReadStream(file, { start, end });
    return new Response(Readable.toWeb(stream) as ReadableStream, {
      status: 206,
      headers: { ...headers, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1) },
    });
  }

  const stream = fs.createReadStream(file);
  return new Response(Readable.toWeb(stream) as ReadableStream, {
    headers: { ...headers, 'Content-Length': String(size) },
  });
}
