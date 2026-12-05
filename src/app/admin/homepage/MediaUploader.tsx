'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { UploadCloud } from 'lucide-react';

type Props = {
  kind: 'video' | 'image';
  /** Server action that receives FormData with the uploaded file's `url`. */
  action: (formData: FormData) => void | Promise<void>;
  label: string;
  accept: string;
  maxMb: number;
};

export default function MediaUploader({ kind, action, label, accept, maxMb }: Props) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState('');

  const upload = (file: File) => {
    setError('');
    if (file.size > maxMb * 1024 * 1024) {
      setError(`That file is ${(file.size / 1024 / 1024).toFixed(1)} MB. The limit is ${maxMb} MB.`);
      return;
    }
    const body = new FormData();
    body.append('file', file);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `/api/admin/upload?kind=${kind}`);
    xhr.upload.onprogress = e => {
      if (e.lengthComputable) setProgress(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = async () => {
      let res: { url?: string; error?: string } = {};
      try {
        res = JSON.parse(xhr.responseText);
      } catch {
        /* non-JSON error page */
      }
      if (xhr.status === 200 && res.url) {
        const fd = new FormData();
        fd.append('url', res.url);
        await action(fd);
        router.refresh();
      } else {
        setError(res.error || 'Upload failed. Please try again.');
      }
      setProgress(null);
      if (inputRef.current) inputRef.current.value = '';
    };
    xhr.onerror = () => {
      setError('Network error while uploading. Please try again.');
      setProgress(null);
    };
    setProgress(0);
    xhr.send(body);
  };

  const busy = progress !== null;

  return (
    <div>
      <label
        className={`flex flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 py-8 text-center transition ${
          busy ? 'border-[color:var(--a-gold)]/50 bg-white/5' : 'cursor-pointer border-white/20 hover:border-[color:var(--a-gold)] hover:bg-white/5'
        }`}
      >
        <UploadCloud className="h-7 w-7 text-[color:var(--a-gold)]" />
        <span className="text-sm font-semibold">{busy ? `Uploading… ${progress}%` : label}</span>
        <span className="adm-dim text-xs">Max {maxMb} MB</span>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          disabled={busy}
          className="sr-only"
          onChange={e => {
            const f = e.target.files?.[0];
            if (f) upload(f);
          }}
        />
      </label>
      {busy && (
        <div className="mt-3 h-1.5 rounded-full bg-white/15 overflow-hidden" role="progressbar" aria-valuenow={progress ?? 0} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full bg-[color:var(--a-gold)] transition-all" style={{ width: `${progress}%` }} />
        </div>
      )}
      {error && <p className="mt-3 text-sm text-[color:var(--a-rose)]" role="alert">{error}</p>}
    </div>
  );
}
