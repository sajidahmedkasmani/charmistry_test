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
        className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed px-6 py-8 text-center transition ${
          busy ? 'border-[#6d172b]/40 bg-[#faf3eb]' : 'border-gray-300 hover:border-[#6d172b] hover:bg-[#faf3eb] cursor-pointer'
        }`}
      >
        <UploadCloud className="w-7 h-7 text-[#6d172b]" />
        <span className="text-sm font-semibold text-gray-900">{busy ? `Uploading… ${progress}%` : label}</span>
        <span className="text-xs text-gray-500">Max {maxMb} MB</span>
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
        <div className="mt-3 h-1.5 rounded-full bg-gray-200 overflow-hidden" role="progressbar" aria-valuenow={progress ?? 0} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full bg-[#6d172b] transition-all" style={{ width: `${progress}%` }} />
        </div>
      )}
      {error && <p className="mt-3 text-sm text-red-600" role="alert">{error}</p>}
    </div>
  );
}
