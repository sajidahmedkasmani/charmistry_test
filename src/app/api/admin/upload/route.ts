import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import type { UploadApiResponse } from 'cloudinary';
import { getCurrentUser } from '@/lib/auth';
import { UPLOAD_DIR, UPLOAD_RULES } from '@/lib/uploads';
import { cloudinary, cloudinaryConfigured } from '@/lib/cloudinary';
import { isChainArtworkSvgUrl } from '@/lib/chain-artwork';

export const runtime = 'nodejs';

const CHAIN_ARTWORK_EAGER_TRANSFORMATION =
  'e_background_removal/e_vectorize:colors:8:corners:40:detail:1.0/f_svg';
const MAX_CHAIN_IMAGE_BYTES = 8 * 1024 * 1024;

type CloudinaryEagerResult = { secure_url?: string; error?: { message?: string } };
type ChainUploadResult = UploadApiResponse & { eager?: CloudinaryEagerResult[] };

async function uploadChainArtwork(req: NextRequest) {
  if (!cloudinaryConfigured) {
    return NextResponse.json(
      { error: 'Chain image upload is unavailable: Cloudinary server credentials are not configured.' },
      { status: 503 }
    );
  }

  const declared = Number(req.headers.get('content-length') ?? 0);
  if (declared > MAX_CHAIN_IMAGE_BYTES + 1024 * 1024) {
    return NextResponse.json({ error: 'Image is too large (max 8 MB).' }, { status: 413 });
  }

  let file: FormDataEntryValue | null;
  try {
    file = (await req.formData()).get('file');
  } catch {
    return NextResponse.json({ error: 'Could not read the uploaded image.' }, { status: 400 });
  }
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'No chain image received.' }, { status: 400 });
  }
  if (file.size > MAX_CHAIN_IMAGE_BYTES) {
    return NextResponse.json({ error: 'Image is too large (max 8 MB).' }, { status: 413 });
  }

  const extension = path.extname(file.name).toLowerCase();
  const contents = Buffer.from(await file.arrayBuffer());
  const isPng =
    extension === '.png' &&
    file.type === 'image/png' &&
    contents.length >= 8 &&
    contents.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const isJpeg =
    (extension === '.jpg' || extension === '.jpeg') &&
    file.type === 'image/jpeg' &&
    contents.length >= 3 &&
    contents[0] === 0xff &&
    contents[1] === 0xd8 &&
    contents[2] === 0xff;
  if (!isPng && !isJpeg) {
    return NextResponse.json({ error: 'Upload a valid PNG or JPEG image.' }, { status: 415 });
  }

  let uploaded: ChainUploadResult | undefined;
  try {
    uploaded = await new Promise<ChainUploadResult>((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          resource_type: 'image',
          public_id: `chain-artwork/chain-${crypto.randomUUID()}`,
          overwrite: false,
          allowed_formats: ['png', 'jpg', 'jpeg'],
          eager: CHAIN_ARTWORK_EAGER_TRANSFORMATION,
          eager_async: false,
        },
        (error, result) => {
          if (error) reject(error);
          else if (!result) reject(new Error('Cloudinary returned no upload result.'));
          else resolve(result as ChainUploadResult);
        }
      );
      stream.end(contents);
    });

    const transformedUrl = uploaded.eager?.[0]?.secure_url;
    if (!transformedUrl || !isChainArtworkSvgUrl(transformedUrl)) {
      if (uploaded.eager?.[0]?.error) {
        console.error('Cloudinary chain SVG transformation failed:', uploaded.eager[0].error);
      }
      await cloudinary.uploader.destroy(uploaded.public_id, { resource_type: 'image', invalidate: true });
      return NextResponse.json(
        { error: 'Cloudinary could not remove the background and convert this image. Check that background removal is enabled on your Cloudinary account, then try again.' },
        { status: 502 }
      );
    }

    return NextResponse.json({ url: transformedUrl });
  } catch (error) {
    console.error('Cloudinary chain image upload failed:', error);
    if (uploaded?.public_id) {
      try {
        await cloudinary.uploader.destroy(uploaded.public_id, { resource_type: 'image', invalidate: true });
      } catch (cleanupError) {
        console.error('Could not remove failed chain image from Cloudinary:', cleanupError);
      }
    }
    return NextResponse.json(
      { error: 'Cloudinary could not process this chain image. Check your Cloudinary account and background-removal feature, then try again.' },
      { status: 502 }
    );
  }
}

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user || (user.role !== 'admin' && user.role !== 'super_admin')) {
    return NextResponse.json({ error: 'Not allowed' }, { status: 401 });
  }

  const requestedKind = new URL(req.url).searchParams.get('kind');
  if (requestedKind === 'chain') return uploadChainArtwork(req);

  const kind = requestedKind === 'image' || requestedKind === 'svg' ? requestedKind : 'video';
  const rules = UPLOAD_RULES[kind];

  const declared = Number(req.headers.get('content-length') ?? 0);
  if (declared > rules.maxBytes + 1024 * 1024) {
    return NextResponse.json({ error: `File is too large (max ${rules.maxBytes / 1024 / 1024} MB).` }, { status: 413 });
  }

  const form = await req.formData();
  const file = form.get('file');
  if (!(file instanceof File)) return NextResponse.json({ error: 'No file received.' }, { status: 400 });

  const isSvgFile = kind === 'svg' && file.name.toLowerCase().endsWith('.svg');
  const ext = isSvgFile ? '.svg' : rules.types[file.type];
  if (!ext) {
    const ok = Object.values(rules.types).join(', ');
    return NextResponse.json({ error: `Unsupported file type. Use ${ok}.` }, { status: 415 });
  }
  if (kind === 'svg' && !isSvgFile) {
    return NextResponse.json({ error: 'Please upload a file with the .svg extension.' }, { status: 415 });
  }
  if (file.size > rules.maxBytes) {
    return NextResponse.json({ error: `File is too large (max ${rules.maxBytes / 1024 / 1024} MB).` }, { status: 413 });
  }

  const contents = Buffer.from(await file.arrayBuffer());
  if (kind === 'svg') {
    let svgHeader = contents.toString('utf8').replace(/^\uFEFF/, '').trimStart();
    while (true) {
      const prolog = /^(?:<\?xml[\s\S]*?\?>|<!--[\s\S]*?-->|<!DOCTYPE\s+svg(?:\s+(?:"[^"]*"|'[^']*'|[^>])*)?>)\s*/i.exec(svgHeader);
      if (!prolog) break;
      svgHeader = svgHeader.slice(prolog[0].length);
    }

    if (!/^<svg(?:\s|>)/i.test(svgHeader) || /<!ENTITY/i.test(contents.toString('utf8'))) {
      return NextResponse.json({ error: 'The file does not contain a valid SVG document.' }, { status: 415 });
    }
  }

  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const name = `${kind}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${ext}`;
  await fs.writeFile(path.join(UPLOAD_DIR, name), contents);

  return NextResponse.json({ url: `/media/${name}` });
}
