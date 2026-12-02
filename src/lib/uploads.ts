import path from 'node:path';

export const UPLOAD_DIR = path.join(process.cwd(), 'public', 'media');

export const UPLOAD_RULES = {
  video: {
    maxBytes: 20 * 1024 * 1024,
    mimeTypes: ['video/mp4', 'video/webm'],
    extensions: ['.mp4', '.webm'],
  },
  image: {
    maxBytes: 5 * 1024 * 1024,
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
    extensions: ['.jpg', '.jpeg', '.png', '.webp'],
  },
} as const;
