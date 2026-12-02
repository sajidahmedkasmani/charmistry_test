import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { getCurrentUser, can } from '@/lib/auth';
import { UPLOAD_DIR, UPLOAD_RULES } from '@/lib/uploads';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user || !can(user, 'edit') || user.role === 'staff') {
      return NextResponse.json({ error: 'Administrator access is required.' }, { status: 401 });
    }
    const kind = request.nextUrl.searchParams.get('kind');
    if (kind !== 'video' && kind !== 'image') {
      return NextResponse.json({ error: 'Invalid upload type.' }, { status: 400 });
    }

    const rules = UPLOAD_RULES[kind];
    const contentLength = Number(request.headers.get('content-length') ?? 0);
    if (contentLength > rules.maxBytes + 1024 * 1024) {
      return NextResponse.json({ error: 'Upload is larger than the allowed limit.' }, { status: 413 });
    }

    const formData = await request.formData();
    const file = formData.get('file');
    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'Choose a file first.' }, { status: 400 });
    }

    const extension = path.extname(file.name).toLowerCase();
    if (!rules.mimeTypes.includes(file.type as never) || !rules.extensions.includes(extension as never)) {
      return NextResponse.json({ error: 'This file format is not supported.' }, { status: 415 });
    }
    if (file.size <= 0 || file.size > rules.maxBytes) {
      return NextResponse.json({ error: `File must be smaller than ${Math.round(rules.maxBytes / 1024 / 1024)} MB.` }, { status: 413 });
    }

    const bytes = Buffer.from(await file.arrayBuffer());
    // Basic signature checks prevent a renamed unrelated file from being served as media.
    const validSignature = kind === 'image'
      ? (extension === '.jpg' || extension === '.jpeg'
          ? bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
          : extension === '.png'
            ? bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
            : bytes.subarray(0, 4).toString() === 'RIFF' && bytes.subarray(8, 12).toString() === 'WEBP')
      : extension === '.mp4'
        ? bytes.subarray(4, 8).toString() === 'ftyp'
        : bytes.subarray(0, 4).toString() === '\x1aE\xdf\xa3';
    if (!validSignature) {
      return NextResponse.json({ error: 'The file content does not match its format.' }, { status: 415 });
    }

    await mkdir(UPLOAD_DIR, { recursive: true });
    const filename = `${kind}-${randomUUID()}${extension}`;
    await writeFile(path.join(UPLOAD_DIR, filename), bytes, { flag: 'wx' });
    return NextResponse.json({ url: `/media/${filename}` });
  } catch (error) {
    console.error('Admin media upload failed:', error);
    return NextResponse.json({ error: 'Upload failed. Please sign in as an administrator and try again.' }, { status: 500 });
  }
}
