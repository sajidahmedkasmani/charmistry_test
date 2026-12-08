'use client';

import { useState } from 'react';
import { UploadCloud } from 'lucide-react';

export default function ChainSvgUpload({ initialUrl = '' }: { initialUrl?: string | null }) {
  const [url, setUrl] = useState(initialUrl ?? '');
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  async function upload(file: File) {
    setError('');
    setUploading(true);
    try {
      const body = new FormData();
      body.append('file', file);
      const response = await fetch('/api/admin/upload?kind=chain', { method: 'POST', body });
      const result = await response.json() as { url?: string; error?: string };
      if (!response.ok || !result.url) {
        throw new Error(result.error || 'Chain image processing failed. Please try again.');
      }
      setUrl(result.url);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'Chain image processing failed. Please try again.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <input type="hidden" name="image_url" value={url} />
      <label className="block">
        <span className="adm-label">Chain image (optional)</span>
        <span className={`adm-btn adm-btn-ghost mt-1.5 inline-flex cursor-pointer ${uploading ? 'pointer-events-none opacity-60' : ''}`}>
          <UploadCloud className="h-4 w-4" />
          {uploading ? 'Removing background & converting…' : url ? 'Replace image' : 'Upload PNG/JPEG'}
          <input
            type="file"
            accept=".png,.jpg,.jpeg,image/png,image/jpeg"
            disabled={uploading}
            className="sr-only"
            onChange={event => {
              const file = event.currentTarget.files?.[0];
              if (file) void upload(file);
              event.currentTarget.value = '';
            }}
          />
        </span>
      </label>
      <p className="adm-dim text-xs">PNG or JPEG, max 8 MB. Background removal/vectorization uses Cloudinary and may require the feature to be enabled on your account.</p>
      {url && (
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="Processed chain SVG preview" className="h-12 w-16 rounded-lg border border-white/10 bg-[#fbf5ee] object-contain p-1" />
          <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={() => setUrl('')}>
            Remove SVG
          </button>
        </div>
      )}
      {error && <p className="text-sm text-[color:var(--a-rose)]" role="alert">{error}</p>}
    </div>
  );
}
