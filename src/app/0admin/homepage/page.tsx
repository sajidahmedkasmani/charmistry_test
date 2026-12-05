import Link from 'next/link';
import { ArrowUp, ArrowDown, Eye, EyeOff, Trash2 } from 'lucide-react';
import { requireAuth } from '@/lib/auth';
import { getHeroVideos, getSiteSettings } from '@/lib/data';
import {
  addHeroVideo,
  toggleHeroVideo,
  moveHeroVideo,
  deleteHeroVideo,
  saveCustomizeImage,
  removeCustomizeImage,
} from '../actions';
import MediaUploader from './MediaUploader';
import ConfirmButton from './ConfirmButton';
import { UPLOAD_RULES } from '@/lib/uploads';

export const dynamic = 'force-dynamic';

const iconBtn =
  'inline-flex items-center justify-center w-9 h-9 rounded-lg border border-gray-200 bg-white text-gray-700 hover:border-[#6d172b] hover:text-[#6d172b] disabled:opacity-40 transition';

export default async function HomepageAdmin() {
  await requireAuth('admin');
  const [videos, settings] = await Promise.all([getHeroVideos(false), getSiteSettings()]);
  const customizeImage = settings.customize_image;
  const videoMb = UPLOAD_RULES.video.maxBytes / 1024 / 1024;
  const imageMb = UPLOAD_RULES.image.maxBytes / 1024 / 1024;

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Homepage</h1>
        <p className="text-sm text-gray-500 mt-1">
          Control the hero videos and the customize-section image. Newsletter sign-ups are under{' '}
          <Link href="/admin/subscribers" className="font-semibold text-[#6d172b] hover:underline">
            Subscribers
          </Link>
          .
        </p>
      </div>

      {/* ---------------- Hero videos ---------------- */}
      <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Hero videos</h2>
          <p className="text-sm text-gray-500 mt-1 leading-relaxed">
            Videos play in the order below, one after another, muted and looping. With no active video, visitors see the
            text-only hero instead.
          </p>
          <ul className="mt-3 text-xs text-gray-500 list-disc pl-5 space-y-1">
            <li>Use MP4 (H.264) or WebM, landscape, around 1920×1080.</li>
            <li>Keep each clip short (10–20 seconds) and under {videoMb} MB so the page loads fast on mobile data.</li>
            <li>Sound is not played on the site, so there is no need to include audio.</li>
          </ul>
        </div>

        {videos.length === 0 ? (
          <p className="rounded-xl bg-[#faf3eb] border border-[#ebd7c3] px-4 py-3 text-sm text-[#5d464b]">
            No videos yet. The homepage is currently showing the text-only hero.
          </p>
        ) : (
          <ul className="divide-y divide-gray-100 rounded-xl border border-gray-200">
            {videos.map((v, i) => (
              <li key={v.id} className="flex flex-wrap items-center gap-4 p-3">
                <video
                  src={v.url}
                  muted
                  playsInline
                  preload="metadata"
                  className="w-36 aspect-video rounded-lg bg-black object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900">Video {i + 1}</p>
                  <p className="text-xs text-gray-500 truncate">{v.url}</p>
                  <span
                    className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      v.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'
                    }`}
                  >
                    {v.is_active ? 'Showing' : 'Hidden'}
                  </span>
                </div>

                <form className="flex items-center gap-2">
                  <input type="hidden" name="id" value={v.id} />
                  <button formAction={moveHeroVideo} name="dir" value="up" disabled={i === 0} className={iconBtn} aria-label="Move up">
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    formAction={moveHeroVideo}
                    name="dir"
                    value="down"
                    disabled={i === videos.length - 1}
                    className={iconBtn}
                    aria-label="Move down"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                  <button formAction={toggleHeroVideo} className={iconBtn} aria-label={v.is_active ? 'Hide video' : 'Show video'}>
                    {v.is_active ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <ConfirmButton
                    action={deleteHeroVideo}
                    label="Delete"
                    message="Delete this video? The uploaded file will be removed too."
                    className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-red-200 text-xs font-bold text-red-700 hover:bg-red-50 transition"
                  />
                </form>
              </li>
            ))}
          </ul>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <MediaUploader
            kind="video"
            action={addHeroVideo}
            label="Choose a video to upload"
            accept="video/mp4,video/webm"
            maxMb={videoMb}
          />
          <form action={addHeroVideo} className="flex flex-col justify-center gap-2">
            <label htmlFor="video-url" className="text-sm font-semibold text-gray-900">
              Or paste a video link
            </label>
            <input
              id="video-url"
              name="url"
              type="url"
              required
              placeholder="https://cdn.example.com/hero.mp4"
              className="w-full p-2.5 border rounded-lg text-sm"
            />
            <p className="text-xs text-gray-500">Must start with https://. Use this if your host does not keep uploaded files.</p>
            <button className="self-start bg-[#6d172b] hover:bg-[#521020] text-white px-5 py-2.5 rounded-lg font-bold text-sm transition">
              Add video
            </button>
          </form>
        </div>
      </section>

      {/* ---------------- Customize image ---------------- */}
      <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 space-y-6">
        <div>
          <h2 className="text-xl font-bold text-gray-900">Customize section image</h2>
          <p className="text-sm text-gray-500 mt-1 leading-relaxed">
            The photo beside &ldquo;Design a bracelet that is only yours&rdquo;. A portrait photo (4:5) works best. Without one,
            the site shows a live bracelet preview.
          </p>
        </div>

        {customizeImage && (
          <div className="flex items-start gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={customizeImage} alt="Current customize section" className="w-40 aspect-[4/5] rounded-xl object-cover border border-gray-200" />
            <form>
              <ConfirmButton
                action={removeCustomizeImage}
                label="Remove image"
                message="Remove this image? The live bracelet preview will be shown instead."
                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-lg border border-red-200 text-xs font-bold text-red-700 hover:bg-red-50 transition"
              />
            </form>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2">
          <MediaUploader
            kind="image"
            action={saveCustomizeImage}
            label={customizeImage ? 'Replace image' : 'Choose an image to upload'}
            accept="image/jpeg,image/png,image/webp"
            maxMb={imageMb}
          />
          <form action={saveCustomizeImage} className="flex flex-col justify-center gap-2">
            <label htmlFor="image-url" className="text-sm font-semibold text-gray-900">
              Or paste an image link
            </label>
            <input
              id="image-url"
              name="url"
              type="url"
              required
              placeholder="https://cdn.example.com/bracelet.jpg"
              className="w-full p-2.5 border rounded-lg text-sm"
            />
            <button className="self-start bg-[#6d172b] hover:bg-[#521020] text-white px-5 py-2.5 rounded-lg font-bold text-sm transition">
              Save image
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
