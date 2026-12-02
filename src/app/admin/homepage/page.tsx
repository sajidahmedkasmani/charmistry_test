import Link from 'next/link';
import { ArrowDown, ArrowUp, Eye, EyeOff } from 'lucide-react';
import { requireAuth } from '@/lib/auth';
import { getHeroVideos, getSiteSettings } from '@/lib/data';
import { UPLOAD_RULES } from '@/lib/uploads';
import {
  addHeroVideo, deleteHeroVideo, moveHeroVideo, removeCustomizeImage,
  saveCustomizeImage, toggleHeroVideo,
} from '../actions';
import MediaUploader from './MediaUploader';
import ConfirmButton from './ConfirmButton';

export const dynamic = 'force-dynamic';
const iconButton = 'inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-700 transition hover:border-[#6d172b] hover:text-[#6d172b] disabled:opacity-30';

export default async function HomepageAdminPage() {
  await requireAuth('admin');
  const [videos, settings] = await Promise.all([getHeroVideos(true), getSiteSettings()]);
  const image = settings.customize_image;
  const videoMb = UPLOAD_RULES.video.maxBytes / 1024 / 1024;
  const imageMb = UPLOAD_RULES.image.maxBytes / 1024 / 1024;

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <header>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9b6c2c]">Storefront content</p>
        <h1 className="mt-1 text-3xl font-bold text-gray-900">Homepage</h1>
        <p className="mt-2 text-sm text-gray-500">Manage the hero video sequence and the custom bracelet feature image.</p>
        <Link href="/admin/subscribers" className="mt-3 inline-flex text-sm font-semibold text-[#6d172b] hover:underline">Manage newsletter subscribers →</Link>
      </header>

      <section className="space-y-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Hero video</h2>
          <p className="mt-1 text-sm leading-relaxed text-gray-500">Add short, muted product or studio clips. Active videos play in order; if none are active, the homepage displays its regular hero artwork.</p>
          <p className="mt-2 text-xs text-gray-500">MP4 (H.264) or WebM · Landscape recommended · Maximum {videoMb} MB per clip.</p>
        </div>

        {videos.length ? <ul className="divide-y divide-gray-100 rounded-xl border border-gray-200">
          {videos.map((video, index) => <li key={video.id} className="flex flex-wrap items-center gap-3 p-3">
            <video src={video.url} muted playsInline preload="metadata" className="aspect-video w-32 shrink-0 rounded-lg bg-black object-cover" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-gray-900">Video {index + 1}</p>
              <p className="truncate text-xs text-gray-500">{video.url}</p>
              <span className={`mt-1 inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${video.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>{video.is_active ? 'Active' : 'Hidden'}</span>
            </div>
            <form className="flex items-center gap-1.5">
              <input type="hidden" name="id" value={video.id} />
              <button formAction={moveHeroVideo} name="dir" value="up" disabled={index === 0} className={iconButton} aria-label="Move video up"><ArrowUp className="h-4 w-4" /></button>
              <button formAction={moveHeroVideo} name="dir" value="down" disabled={index === videos.length - 1} className={iconButton} aria-label="Move video down"><ArrowDown className="h-4 w-4" /></button>
              <button formAction={toggleHeroVideo} className={iconButton} aria-label={video.is_active ? 'Hide video' : 'Activate video'}>{video.is_active ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}</button>
              <ConfirmButton action={deleteHeroVideo} label="Delete" message="Delete this video from the homepage? Uploaded files will also be removed." className="h-9 rounded-lg border border-red-200 px-3 text-xs font-semibold text-red-700 hover:bg-red-50" />
            </form>
          </li>)}
        </ul> : <p className="rounded-xl border border-dashed border-[#dfcbb9] bg-[#faf5ef] px-4 py-5 text-sm text-[#6b5350]">No hero videos added. The standard homepage hero will remain visible.</p>}

        <div className="grid gap-6 md:grid-cols-2">
          <MediaUploader kind="video" action={addHeroVideo} label="Upload a hero video" accept="video/mp4,video/webm" maxMb={videoMb} />
          <form action={addHeroVideo} className="flex flex-col justify-center gap-2">
            <label htmlFor="hero-video-url" className="text-sm font-semibold text-gray-900">Or use a hosted video URL</label>
            <input id="hero-video-url" name="url" type="url" required placeholder="https://cdn.example.com/hero.mp4" className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#6d172b]" />
            <p className="text-xs text-gray-500">Use a direct HTTPS link to an MP4 or WebM file.</p>
            <button className="self-start rounded-full bg-[#6d172b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#521020]">Add video URL</button>
          </form>
        </div>
      </section>

      <section className="space-y-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-7">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Customize section image</h2>
          <p className="mt-1 text-sm text-gray-500">This image appears beside the homepage invitation to design a custom bracelet. Portrait images work best.</p>
        </div>
        {image && <div className="flex flex-wrap items-start gap-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="Current homepage customize feature" className="aspect-[4/5] w-36 rounded-xl border border-gray-200 object-cover" />
          <form><ConfirmButton action={removeCustomizeImage} label="Remove image" message="Remove this image? The built-in bracelet preview will be shown instead." className="rounded-full border border-red-200 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-50" /></form>
        </div>}
        <div className="grid gap-6 md:grid-cols-2">
          <MediaUploader kind="image" action={saveCustomizeImage} label={image ? 'Replace customize image' : 'Upload customize image'} accept="image/jpeg,image/png,image/webp" maxMb={imageMb} />
          <form action={saveCustomizeImage} className="flex flex-col justify-center gap-2">
            <label htmlFor="customize-image-url" className="text-sm font-semibold text-gray-900">Or use a hosted image URL</label>
            <input id="customize-image-url" name="url" type="url" required placeholder="https://cdn.example.com/bracelet.webp" className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-[#6d172b]" />
            <button className="self-start rounded-full bg-[#6d172b] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#521020]">Save image URL</button>
          </form>
        </div>
      </section>
    </div>
  );
}
