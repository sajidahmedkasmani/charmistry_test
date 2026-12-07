import path from 'path';

// Uploaded media lives OUTSIDE /public so files added after the build are still served
// (served through /media/[name]). Point UPLOAD_DIR at a persistent disk in production.
export const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(process.cwd(), 'uploads');

export const UPLOAD_RULES = {
  video: {
    maxBytes: 80 * 1024 * 1024,
    types: { 'video/mp4': '.mp4', 'video/webm': '.webm' } as Record<string, string>,
  },
  image: {
    maxBytes: 8 * 1024 * 1024,
    types: { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp' } as Record<string, string>,
  },
  svg: {
    maxBytes: 2 * 1024 * 1024,
    types: { 'image/svg+xml': '.svg' } as Record<string, string>,
  },
};

export const MEDIA_CONTENT_TYPES: Record<string, string> = {
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};
