import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { getCurrentUser } from '@/lib/auth';
import { UPLOAD_DIR, UPLOAD_RULES } from '@/lib/uploads';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || (user.role !== 'admin' && user.role !== 'super_admin')) {
    return NextResponse.json({ error: 'Not allowed' }, { status: 401 });
  }

  const kind = new URL(req.url).searchParams.get('kind') === 'image' ? 'image' : 'video';
  const rules = UPLOAD_RULES[kind];

  const declared = Number(req.headers.get('content-length') ?? 0);
  if (declared > rules.maxBytes + 1024 * 1024) {
    return NextResponse.json({ error: `File is too large (max ${rules.maxBytes / 1024 / 1024} MB).` }, { status: 413 });
  }

  const form = await req.formData();
  const file = form.get('file');
  if (!(file instanceof File)) return NextResponse.json({ error: 'No file received.' }, { status: 400 });

  const ext = rules.types[file.type];
  if (!ext) {
    const ok = Object.values(rules.types).join(', ');
    return NextResponse.json({ error: `Unsupported file type. Use ${ok}.` }, { status: 415 });
  }
  if (file.size > rules.maxBytes) {
    return NextResponse.json({ error: `File is too large (max ${rules.maxBytes / 1024 / 1024} MB).` }, { status: 413 });
  }

  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const name = `${kind}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
  await fs.writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()));

  return NextResponse.json({ url: `/media/${name}` });
}
