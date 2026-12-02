'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { UploadCloud } from 'lucide-react';

type Props = {
  kind: 'video' | 'image';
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

  function upload(file: File) {
    setError('');
    if (file.size > maxMb * 1024 * 1024) {
      setError(`This file is ${(file.size / 1024 / 1024).toFixed(1)} MB. The limit is ${maxMb} MB.`);
      return;
    }
    const body = new FormData();
    body.append('file', file);
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `/api/admin/upload?kind=${kind}`);
    xhr.upload.onprogress = event => {
      if (event.lengthComputable) setProgress(Math.round((event.loaded / event.total) * 100));
    };
    xhr.onload = async () => {
      let result: { url?: string; error?: string } = {};
      try { result = JSON.parse(xhr.responseText); } catch { /* handled below */ }
      if (xhr.status === 200 && result.url) {
        try {
          const form = new FormData();
          form.set('url', result.url);
          await action(form);
          router.refresh();
        } catch {
          setError('The file uploaded, but could not be saved. Please refresh and try again.');
        }
      } else {
        setError(result.error || 'Upload failed. Please try again.');
      }
      setProgress(null);
      if (inputRef.current) inputRef.current.value = '';
    };
    xhr.onerror = () => {
      setError('Network error while uploading. Please try again.');
      setProgress(null);
      if (inputRef.current) inputRef.current.value = '';
    };
    setProgress(0);
    xhr.send(body);
  }

  const busy = progress !== null;
  return (
    <div>
      <label className={`flex min-h-36 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-6 py-7 text-center transition ${busy ? 'border-[#6d172b]/40 bg-[#faf3eb]' : 'cursor-pointer border-gray-300 hover:border-[#6d172b] hover:bg-[#faf3eb]'}`}>
        <UploadCloud className="h-7 w-7 text-[#6d172b]" />
        <span className="text-sm font-semibold text-gray-900">{busy ? `Uploading… ${progress}%` : label}</span>
        <span className="text-xs text-gray-500">Maximum {maxMb} MB</span>
        <input ref={inputRef} type="file" accept={accept} disabled={busy} className="sr-only" onChange={event => {
          const file = event.target.files?.[0];
          if (file) upload(file);
        }} />
      </label>
      {busy && <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-gray-200" role="progressbar" aria-valuenow={progress ?? 0} aria-valuemin={0} aria-valuemax={100}><div className="h-full bg-[#6d172b] transition-all" style={{ width: `${progress}%` }} /></div>}
      {error && <p role="alert" className="mt-3 text-sm text-red-600">{error}</p>}
    </div>
  );
}
