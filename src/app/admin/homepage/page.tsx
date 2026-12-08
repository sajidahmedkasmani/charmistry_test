import Link from 'next/link';
import { ArrowDown, ArrowUp, Eye, EyeOff, Plus } from 'lucide-react';
import { requireAuth } from '@/lib/auth';
import { getHeroVideos, getSiteSettings } from '@/lib/data';
import { pool } from '@/lib/db';
import type { FAQ, Testimonial } from '@/lib/home-content';
import {
  addHeroVideo,
  toggleHeroVideo,
  moveHeroVideo,
  deleteHeroVideo,
  saveCustomizeImage,
  removeCustomizeImage,
  saveTestimonial,
  deleteTestimonial,
  saveFaq,
  deleteFaq,
} from '../actions';
import MediaUploader from './MediaUploader';
import ConfirmButton from './ConfirmButton';
import { UPLOAD_RULES } from '@/lib/uploads';
import { Chip, Empty, Field, Glass, PageHeader, Switch } from '../ui';

export const dynamic = 'force-dynamic';

function isMissingContentTable(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === 'ER_NO_SUCH_TABLE';
}

export default async function HomepageAdmin() {
  await requireAuth('admin');
  const [videos, settings] = await Promise.all([getHeroVideos(false), getSiteSettings()]);
  let testimonials: Testimonial[] = [];
  let faqs: FAQ[] = [];
  let contentTablesReady = true;
  try {
    const [testimonialRows, faqRows] = await Promise.all([
      pool.query('SELECT id, name, city, quote, item, sort_order, is_active FROM homepage_testimonials ORDER BY sort_order ASC, id ASC'),
      pool.query('SELECT id, question AS q, answer AS a, sort_order, is_active FROM homepage_faqs ORDER BY sort_order ASC, id ASC'),
    ]);
    testimonials = testimonialRows[0] as Testimonial[];
    faqs = faqRows[0] as FAQ[];
  } catch (error) {
    if (isMissingContentTable(error)) contentTablesReady = false;
    else throw error;
  }
  const customizeImage = settings.customize_image;
  const videoMb = UPLOAD_RULES.video.maxBytes / 1024 / 1024;
  const imageMb = UPLOAD_RULES.image.maxBytes / 1024 / 1024;

  return (
    <div className="space-y-5">
      <PageHeader
        title="Homepage"
        note="Manage hero videos, customer reviews, FAQs and the customize-section photo. Newsletter sign-ups live under Subscribers."
        action={
          <Link href="/admin/subscribers" className="adm-btn adm-btn-ghost adm-btn-sm">
            Subscribers
          </Link>
        }
      />

      {/* ---------------- Hero videos ---------------- */}
      <Glass className="space-y-6 p-5 sm:p-7">
        <div>
          <h2 className="font-editorial text-3xl leading-none">Hero videos</h2>
          <p className="adm-dim mt-2.5 text-sm leading-relaxed">
            Videos play in the order below, muted, one after another. With no active video the homepage shows the text hero.
          </p>
          <ul className="adm-dim mt-3 list-disc space-y-1 pl-5 text-xs">
            <li>MP4 (H.264) or WebM, landscape, around 1920×1080.</li>
            <li>Keep each clip 10 to 20 seconds and under {videoMb} MB so it loads fast on mobile data.</li>
            <li>Audio is never played, so no need to include it.</li>
          </ul>
        </div>

        {videos.length === 0 ? (
          <p className="adm-soft px-4 py-3 text-sm">No videos yet. The homepage is showing the text-only hero.</p>
        ) : (
          <ul className="space-y-2.5">
            {videos.map((v, i) => (
              <li key={v.id} className="adm-soft flex flex-wrap items-center gap-3 p-3">
                <video src={v.url} muted playsInline preload="metadata" className="aspect-video w-28 shrink-0 rounded-xl bg-black object-cover sm:w-36" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">Video {i + 1}</p>
                  <p className="adm-dim truncate text-xs">{v.url}</p>
                  <div className="mt-1.5">
                    <Chip tone={v.is_active ? 'emerald' : 'neutral'}>{v.is_active ? 'Showing' : 'Hidden'}</Chip>
                  </div>
                </div>

                <div className="flex w-full items-center gap-2 sm:w-auto">
                  <form action={moveHeroVideo}>
                    <input type="hidden" name="id" value={v.id} />
                    <input type="hidden" name="dir" value="up" />
                    <button disabled={i === 0} className="adm-icon" aria-label="Move up">
                      <ArrowUp className="h-4 w-4" />
                    </button>
                  </form>
                  <form action={moveHeroVideo}>
                    <input type="hidden" name="id" value={v.id} />
                    <input type="hidden" name="dir" value="down" />
                    <button disabled={i === videos.length - 1} className="adm-icon" aria-label="Move down">
                      <ArrowDown className="h-4 w-4" />
                    </button>
                  </form>
                  <form action={toggleHeroVideo}>
                    <input type="hidden" name="id" value={v.id} />
                    <button className="adm-icon" aria-label={v.is_active ? 'Hide video' : 'Show video'}>
                      {v.is_active ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </form>
                  <form className="ml-auto">
                    <input type="hidden" name="id" value={v.id} />
                    <ConfirmButton
                      action={deleteHeroVideo}
                      label="Delete"
                      message="Delete this video? The uploaded file will be removed too."
                      className="adm-btn adm-btn-danger adm-btn-sm"
                    />
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          <MediaUploader kind="video" action={addHeroVideo} label="Choose a video to upload" accept="video/mp4,video/webm" maxMb={videoMb} />
          <form action={addHeroVideo} className="flex flex-col justify-center gap-2.5">
            <label htmlFor="video-url" className="adm-label !mb-0">Or paste a video link</label>
            <input id="video-url" name="url" type="url" required placeholder="https://cdn.example.com/hero.mp4" className="adm-input" />
            <p className="adm-dim text-xs">Must start with https://. Use this if your host does not keep uploaded files.</p>
            <button className="adm-btn adm-btn-primary self-start">Add video</button>
          </form>
        </div>
      </Glass>

      {!contentTablesReady ? (
        <p className="adm-soft px-4 py-3 text-sm">
          Testimonials and FAQs need their database tables first. Run <code className="adm-col">npm run setup:homepage-content</code>, then refresh this page.
        </p>
      ) : (
        <>
          <Glass className="space-y-5 p-5 sm:p-7" delay={0.12}>
            <div>
              <h2 className="font-editorial text-3xl leading-none">Customer testimonials</h2>
              <p className="adm-dim mt-2.5 text-sm">Add, edit or hide reviews displayed on the homepage. Lower display-order numbers appear first.</p>
            </div>
            <details className="adm-soft overflow-hidden">
              <summary className="flex items-center gap-3 p-4">
                <Plus className="h-5 w-5 text-[color:var(--a-gold)]" />
                <span className="font-semibold">Add testimonial</span>
              </summary>
              <form action={saveTestimonial} className="grid gap-4 border-t border-white/10 p-4 sm:grid-cols-2">
                <Field label="Customer name" name="name" required placeholder="Areeba K." />
                <Field label="City" name="city" required placeholder="Lahore" />
                <label className="block sm:col-span-2">
                  <span className="adm-label">Review</span>
                  <textarea name="quote" rows={3} required maxLength={2000} className="adm-input" />
                </label>
                <Field label="Purchased item" name="item" required placeholder="Custom bracelet, size M" />
                <Field label="Display order" name="sort_order" type="number" defaultValue={testimonials.length + 1} hint="Lower numbers appear first." />
                <div className="flex items-end"><Switch name="is_active" label="Show on homepage" defaultChecked /></div>
                <div className="sm:col-span-2"><button className="adm-btn adm-btn-primary">Add testimonial</button></div>
              </form>
            </details>
            {testimonials.length === 0 ? <Empty>No testimonials yet.</Empty> : (
              <ul className="space-y-3">
                {testimonials.map(testimonial => (
                  <li key={testimonial.id} className="adm-soft overflow-hidden">
                    <form action={saveTestimonial} className="grid gap-4 p-4 sm:grid-cols-2">
                      <input type="hidden" name="id" value={testimonial.id} />
                      <Field label="Customer name" name="name" defaultValue={testimonial.name} required />
                      <Field label="City" name="city" defaultValue={testimonial.city} required />
                      <label className="block sm:col-span-2">
                        <span className="adm-label">Review</span>
                        <textarea name="quote" rows={3} required maxLength={2000} defaultValue={testimonial.quote} className="adm-input" />
                      </label>
                      <Field label="Purchased item" name="item" defaultValue={testimonial.item} required />
                      <Field label="Display order" name="sort_order" type="number" defaultValue={testimonial.sort_order ?? 0} />
                      <div className="flex items-end"><Switch name="is_active" label="Show on homepage" defaultChecked={!!testimonial.is_active} /></div>
                      <div className="flex items-center gap-2 sm:col-span-2">
                        <button className="adm-btn adm-btn-primary">Save testimonial</button>
                        <ConfirmButton
                          action={deleteTestimonial}
                          label="Delete"
                          message={`Delete the testimonial from ${testimonial.name}?`}
                          className="adm-btn adm-btn-danger adm-btn-sm"
                        />
                      </div>
                    </form>
                  </li>
                ))}
              </ul>
            )}
          </Glass>

          <Glass className="space-y-5 p-5 sm:p-7" delay={0.16}>
            <div>
              <h2 className="font-editorial text-3xl leading-none">Frequently asked questions</h2>
              <p className="adm-dim mt-2.5 text-sm">Manage the questions and answers shown in the homepage FAQ section.</p>
            </div>
            <details className="adm-soft overflow-hidden">
              <summary className="flex items-center gap-3 p-4">
                <Plus className="h-5 w-5 text-[color:var(--a-gold)]" />
                <span className="font-semibold">Add FAQ</span>
              </summary>
              <form action={saveFaq} className="grid gap-4 border-t border-white/10 p-4">
                <label className="block">
                  <span className="adm-label">Question</span>
                  <input name="question" required maxLength={500} className="adm-input" />
                </label>
                <label className="block">
                  <span className="adm-label">Answer</span>
                  <textarea name="answer" rows={3} required maxLength={4000} className="adm-input" />
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Display order" name="sort_order" type="number" defaultValue={faqs.length + 1} hint="Lower numbers appear first." />
                  <div className="flex items-end"><Switch name="is_active" label="Show on homepage" defaultChecked /></div>
                </div>
                <div><button className="adm-btn adm-btn-primary">Add FAQ</button></div>
              </form>
            </details>
            {faqs.length === 0 ? <Empty>No FAQs yet.</Empty> : (
              <ul className="space-y-3">
                {faqs.map(faq => (
                  <li key={faq.id} className="adm-soft overflow-hidden">
                    <form action={saveFaq} className="grid gap-4 p-4">
                      <input type="hidden" name="id" value={faq.id} />
                      <label className="block">
                        <span className="adm-label">Question</span>
                        <input name="question" required maxLength={500} defaultValue={faq.q} className="adm-input" />
                      </label>
                      <label className="block">
                        <span className="adm-label">Answer</span>
                        <textarea name="answer" rows={3} required maxLength={4000} defaultValue={faq.a} className="adm-input" />
                      </label>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <Field label="Display order" name="sort_order" type="number" defaultValue={faq.sort_order ?? 0} />
                        <div className="flex items-end"><Switch name="is_active" label="Show on homepage" defaultChecked={!!faq.is_active} /></div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button className="adm-btn adm-btn-primary">Save FAQ</button>
                        <ConfirmButton
                          action={deleteFaq}
                          label="Delete"
                          message="Delete this FAQ?"
                          className="adm-btn adm-btn-danger adm-btn-sm"
                        />
                      </div>
                    </form>
                  </li>
                ))}
              </ul>
            )}
          </Glass>
        </>
      )}

      {/* ---------------- Customize image ---------------- */}
      <Glass className="space-y-6 p-5 sm:p-7" delay={0.08}>
        <div>
          <h2 className="font-editorial text-3xl leading-none">Customize section photo</h2>
          <p className="adm-dim mt-2.5 text-sm leading-relaxed">
            Shown beside &ldquo;Design a bracelet that is only yours&rdquo;. A portrait photo (4:5) works best. Without one, a live bracelet preview is shown.
          </p>
        </div>

        {customizeImage && (
          <div className="flex items-start gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={customizeImage} alt="Current customize section" className="aspect-[4/5] w-36 rounded-2xl border border-white/10 object-cover" />
            <form>
              <ConfirmButton
                action={removeCustomizeImage}
                label="Remove image"
                message="Remove this image? The live bracelet preview will be shown instead."
                className="adm-btn adm-btn-danger adm-btn-sm"
              />
            </form>
          </div>
        )}

        <div className="grid gap-5 md:grid-cols-2">
          <MediaUploader
            kind="image"
            action={saveCustomizeImage}
            label={customizeImage ? 'Replace image' : 'Choose an image to upload'}
            accept="image/jpeg,image/png,image/webp"
            maxMb={imageMb}
          />
          <form action={saveCustomizeImage} className="flex flex-col justify-center gap-2.5">
            <label htmlFor="image-url" className="adm-label !mb-0">Or paste an image link</label>
            <input id="image-url" name="url" type="url" required placeholder="https://cdn.example.com/bracelet.jpg" className="adm-input" />
            <button className="adm-btn adm-btn-primary self-start">Save image</button>
          </form>
        </div>
      </Glass>
    </div>
  );
}
