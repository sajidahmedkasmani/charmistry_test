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
      const response = await fetch('/api/admin/upload?kind=svg', { method: 'POST', body });
      const result = await response.json() as { url?: string; error?: string };
      if (!response.ok || !result.url) {
        throw new Error(result.error || 'SVG upload failed. Please try again.');
      }
      setUrl(result.url);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : 'SVG upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <input type="hidden" name="image_url" value={url} />
      <label className="block">
        <span className="adm-label">Chain SVG (optional)</span>
        <span className={`adm-btn adm-btn-ghost mt-1.5 inline-flex cursor-pointer ${uploading ? 'pointer-events-none opacity-60' : ''}`}>
          <UploadCloud className="h-4 w-4" />
          {uploading ? 'Uploading…' : url ? 'Replace SVG' : 'Upload SVG'}
          <input
            type="file"
            accept=".svg,image/svg+xml"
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
      <p className="adm-dim text-xs">SVG only, max 2 MB. Leave empty to use the built-in chain design.</p>
      {url && (
        <div className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="Uploaded chain SVG preview" className="h-12 w-16 rounded-lg border border-white/10 bg-[#fbf5ee] object-contain p-1" />
          <button type="button" className="adm-btn adm-btn-ghost adm-btn-sm" onClick={() => setUrl('')}>
            Remove SVG
          </button>
        </div>
      )}
      {error && <p className="text-sm text-[color:var(--a-rose)]" role="alert">{error}</p>}
    </div>
  );
}
