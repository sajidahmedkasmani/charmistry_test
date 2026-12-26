'use server';

import { pool } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import bcrypt from 'bcryptjs';
import { setSession, clearSession, requireAuth, can } from '@/lib/auth';
import fs from 'fs/promises';
import path from 'path';
import { UPLOAD_DIR } from '@/lib/uploads';
import { isSavedChainArtworkUrl } from '@/lib/chain-artwork';

// ---------- Auth ----------
export async function loginAction(formData: FormData) {
  const email = String(formData.get('email') ?? '').trim();
  const password = String(formData.get('password') ?? '');

  const [rows]: any = await pool.query(
    'SELECT * FROM users WHERE email = ? AND is_active = 1',
    [email]
  );
  const user = rows[0];
  if (!user) return { error: 'Invalid credentials' };

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return { error: 'Invalid credentials' };

  await setSession(user.id);
  redirect('/admin');
}

export async function logoutAction() {
  await clearSession();
  redirect('/admin/login');
}

// ---------- Users (super_admin only) ----------
export async function createUserAction(formData: FormData) {
  const me = await requireAuth('super_admin');
  if (!can(me, 'manage_users')) return;

  const name = String(formData.get('name') ?? '');
  const email = String(formData.get('email') ?? '');
  const password = String(formData.get('password') ?? '');
  const role = String(formData.get('role') ?? 'staff');

  if (!name || !email || !password) return;

  const hash = await bcrypt.hash(password, 10);
  await pool.query(
    'INSERT INTO users (name, email, password_hash, role) VALUES (?,?,?,?)',
    [name, email, hash, role]
  );
  revalidatePath('/admin/users');
}

export async function updateUserAction(formData: FormData) {
  await requireAuth('super_admin');
  const id = Number(formData.get('id'));
  const name = String(formData.get('name') ?? '');
  const role = String(formData.get('role') ?? 'staff');
  const isActive = formData.get('is_active') ? 1 : 0;
  const password = String(formData.get('password') ?? '');

  if (password) {
    const hash = await bcrypt.hash(password, 10);
    await pool.query(
      'UPDATE users SET name=?, role=?, is_active=?, password_hash=? WHERE id=?',
      [name, role, isActive, hash, id]
    );
  } else {
    await pool.query(
      'UPDATE users SET name=?, role=?, is_active=? WHERE id=?',
      [name, role, isActive, id]
    );
  }
  revalidatePath('/admin/users');
}

export async function deleteUserAction(formData: FormData) {
  const me = await requireAuth('super_admin');
  const id = Number(formData.get('id'));
  if (id === me.id) return;
  await pool.query('DELETE FROM users WHERE id = ?', [id]);
  revalidatePath('/admin/users');
}

// ---------- Products ----------
export async function saveProduct(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'edit')) return;

  const id = formData.get('id') ? Number(formData.get('id')) : null;
  const data = {
    category_id: Number(formData.get('category_id')) || null,
    name: String(formData.get('name') ?? ''),
    slug: String(formData.get('slug') ?? ''),
    description: String(formData.get('description') ?? ''),
    price: Number(formData.get('price')) || 0,
    image_url: String(formData.get('image_url') ?? '') || null,
    image_urls: (() => {
      try {
        const value = JSON.parse(String(formData.get('image_urls') ?? '[]'));
        return JSON.stringify(Array.isArray(value) ? value.filter((url): url is string => typeof url === 'string' && url.trim().length > 0).slice(0, 3) : []);
      } catch {
        return JSON.stringify([]);
      }
    })(),
    material: String(formData.get('material') ?? '') || null,
    plating: String(formData.get('plating') ?? '') || null,
    is_featured: formData.get('is_featured') ? 1 : 0,
    is_active: formData.get('is_active') ? 1 : 0,
  };

  if (id) {
    await pool.query(
      `UPDATE products SET category_id=?, name=?, slug=?, description=?, price=?, image_url=?, image_urls=?, material=?, plating=?, is_featured=?, is_active=? WHERE id=?`,
      [...Object.values(data), id]
    );
  } else {
    await pool.query(
      `INSERT INTO products (category_id, name, slug, description, price, image_url, image_urls, material, plating, is_featured, is_active) VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
      Object.values(data)
    );
  }
  revalidatePath('/admin/products');
  revalidatePath('/products');
  revalidatePath('/');
}

export async function deleteProduct(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'delete')) return;
  await pool.query('DELETE FROM products WHERE id = ?', [Number(formData.get('id'))]);
  revalidatePath('/admin/products');
  revalidatePath('/products');
  revalidatePath('/');
}

// ---------- Charms ----------
export async function saveCharm(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'edit')) return;

  const id = formData.get('id') ? Number(formData.get('id')) : null;
  const data = {
    name: String(formData.get('name') ?? '').trim(),
    emoji: String(formData.get('emoji') ?? '').trim() || null,
    svg_key: String(formData.get('svg_key') ?? '').trim(),
    price: Number(formData.get('price')) || 0,
    is_active: formData.get('is_active') ? 1 : 0,
  };

  if (id) {
    await pool.query(
      'UPDATE charms SET name=?, emoji=?, svg_key=?, price=?, is_active=? WHERE id=?',
      [...Object.values(data), id]
    );
  } else {
    await pool.query(
      'INSERT INTO charms (name, emoji, svg_key, price, is_active) VALUES (?,?,?,?,?)',
      Object.values(data)
    );
  }
  revalidatePath('/admin/charms');
  revalidatePath('/charm-bar');
  revalidatePath('/customize');
  revalidatePath('/customize/bracelet');
  revalidatePath('/customize/necklace');
  revalidatePath('/');
}

export async function deleteCharm(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'delete')) return;
  await pool.query('DELETE FROM charms WHERE id = ?', [Number(formData.get('id'))]);
  revalidatePath('/admin/charms');
  revalidatePath('/charm-bar');
  revalidatePath('/customize');
  revalidatePath('/customize/bracelet');
  revalidatePath('/customize/necklace');
}

// ---------- Chains ----------
export async function saveChain(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'edit')) return;

  const id = formData.get('id') ? Number(formData.get('id')) : null;
  const rawName = String(formData.get('name') ?? '').trim();
  const rawColor = String(formData.get('color_name') ?? '18K Gold Plated').trim();
  const rawSlug =
    String(formData.get('slug') ?? '').trim() ||
    `${rawName}-${rawColor}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const imageUrl = String(formData.get('image_url') ?? '').trim();
  if (imageUrl && !isSavedChainArtworkUrl(imageUrl)) {
    throw new Error('Please upload a PNG or JPEG chain image and wait for Cloudinary to convert it.');
  }

  const data = {
    name: rawName,
    slug: rawSlug,
    base_price: Number(formData.get('base_price')) || 0,
    extra_price: Number(formData.get('extra_price')) || 0,
    image_url: imageUrl || null,
    is_active: formData.get('is_active') ? 1 : 0,
    color_name: rawColor,
    color_hex: String(formData.get('color_hex') ?? '#d4af37').trim(),
    design_style: String(formData.get('design_style') ?? 'cable').trim(),
    sizes: String(formData.get('sizes') ?? 'S,M,L').trim() || 'S,M,L',
    description: String(formData.get('description') ?? '').trim() || null,
  };

  if (id) {
    await pool.query(
      `UPDATE chains SET name=?, slug=?, base_price=?, extra_price=?, image_url=?, is_active=?, color_name=?, color_hex=?, design_style=?, sizes=?, description=? WHERE id=?`,
      [...Object.values(data), id]
    );
  } else {
    await pool.query(
      `INSERT INTO chains (name, slug, base_price, extra_price, image_url, is_active, color_name, color_hex, design_style, sizes, description) VALUES (?,?,?,?,?,?,?,?,?,?,?)`,
      Object.values(data)
    );
  }
  revalidatePath('/admin/chains');
  revalidatePath('/charm-bar');
  revalidatePath('/customize');
  revalidatePath('/customize/bracelet');
  revalidatePath('/customize/necklace');
  revalidatePath('/');
}

export async function deleteChain(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'delete')) return;
  await pool.query('DELETE FROM chains WHERE id = ?', [Number(formData.get('id'))]);
  revalidatePath('/admin/chains');
  revalidatePath('/charm-bar');
  revalidatePath('/customize');
  revalidatePath('/customize/bracelet');
  revalidatePath('/customize/necklace');
  revalidatePath('/');
}

// ---------- Order status ----------
export async function updateOrderStatus(formData: FormData) {
  await requireAuth('admin');
  const id = Number(formData.get('id'));
  const status = String(formData.get('status') ?? 'pending');
  await pool.query('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
  revalidatePath('/admin/orders');
  revalidatePath(`/admin/orders/${id}`);
  revalidatePath('/admin');
}

// ---------- Homepage: hero videos, images, newsletter ----------
function cleanMediaUrl(raw: string): string | null {
  const url = raw.trim();
  if (/^\/media\/[\w.-]+$/.test(url)) return url; // uploaded through the admin
  if (/^https:\/\/\S+$/.test(url)) return url; // external (CDN) link
  return null;
}

async function removeLocalFile(url: string) {
  if (!url.startsWith('/media/')) return;
  try {
    await fs.unlink(path.join(UPLOAD_DIR, path.basename(url)));
  } catch {
    /* already gone */
  }
}

function refreshHome() {
  revalidatePath('/');
  revalidatePath('/admin/homepage');
}

export async function addHeroVideo(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'edit')) return;
  const url = cleanMediaUrl(String(formData.get('url') ?? ''));
  if (!url) return;
  const [[r]]: any = await pool.query('SELECT COALESCE(MAX(sort_order), 0) + 1 AS n FROM hero_videos');
  await pool.query('INSERT INTO hero_videos (url, sort_order, is_active) VALUES (?, ?, 1)', [url, r.n]);
  refreshHome();
}

export async function toggleHeroVideo(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'edit')) return;
  await pool.query('UPDATE hero_videos SET is_active = 1 - is_active WHERE id = ?', [Number(formData.get('id'))]);
  refreshHome();
}

export async function moveHeroVideo(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'edit')) return;
  const id = Number(formData.get('id'));
  const dir = formData.get('dir') === 'up' ? -1 : 1;
  const [rows]: any = await pool.query('SELECT id FROM hero_videos ORDER BY sort_order ASC, id ASC');
  const ids: number[] = rows.map((r: any) => r.id);
  const i = ids.indexOf(id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= ids.length) return;
  [ids[i], ids[j]] = [ids[j], ids[i]];
  for (let k = 0; k < ids.length; k++) {
    await pool.query('UPDATE hero_videos SET sort_order = ? WHERE id = ?', [k + 1, ids[k]]);
  }
  refreshHome();
}

export async function deleteHeroVideo(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'delete')) return;
  const id = Number(formData.get('id'));
  const [[row]]: any = await pool.query('SELECT url FROM hero_videos WHERE id = ?', [id]);
  await pool.query('DELETE FROM hero_videos WHERE id = ?', [id]);
  if (row?.url) await removeLocalFile(row.url);
  refreshHome();
}

export async function saveCustomizeImage(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'edit')) return;
  const url = cleanMediaUrl(String(formData.get('url') ?? ''));
  if (!url) return;
  const [[old]]: any = await pool.query("SELECT setting_value FROM site_settings WHERE setting_key = 'customize_image'");
  await pool.query(
    "INSERT INTO site_settings (setting_key, setting_value) VALUES ('customize_image', ?) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)",
    [url]
  );
  if (old?.setting_value && old.setting_value !== url) await removeLocalFile(old.setting_value);
  refreshHome();
}

export async function removeCustomizeImage() {
  const me = await requireAuth('admin');
  if (!can(me, 'delete')) return;
  const [[old]]: any = await pool.query("SELECT setting_value FROM site_settings WHERE setting_key = 'customize_image'");
  await pool.query("DELETE FROM site_settings WHERE setting_key = 'customize_image'");
  if (old?.setting_value) await removeLocalFile(old.setting_value);
  refreshHome();
}

export async function deleteSubscriber(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'delete')) return;
  await pool.query('DELETE FROM newsletter_subscribers WHERE id = ?', [Number(formData.get('id'))]);
  revalidatePath('/admin/subscribers');
}

function getContentFormValue(formData: FormData, key: string, label: string, maxLength: number): string {
  const value = String(formData.get(key) ?? '').trim();
  if (!value) throw new Error(`${label} is required.`);
  if (value.length > maxLength) throw new Error(`${label} must be ${maxLength} characters or fewer.`);
  return value;
}

function getContentSortOrder(formData: FormData): number {
  const value = Number(formData.get('sort_order') ?? 0);
  if (!Number.isInteger(value) || value < 0) throw new Error('Display order must be a non-negative whole number.');
  return value;
}

function getOptionalContentId(formData: FormData): number | null {
  const rawId = String(formData.get('id') ?? '').trim();
  if (!rawId) return null;
  const id = Number(rawId);
  if (!Number.isInteger(id) || id < 1) throw new Error('A valid content ID is required.');
  return id;
}

export async function saveTestimonial(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'edit')) return;

  const id = getOptionalContentId(formData);
  const name = getContentFormValue(formData, 'name', 'Customer name', 120);
  const city = getContentFormValue(formData, 'city', 'City', 120);
  const quote = getContentFormValue(formData, 'quote', 'Review', 2000);
  const item = getContentFormValue(formData, 'item', 'Purchased item', 255);
  const sortOrder = getContentSortOrder(formData);
  const isActive = formData.get('is_active') ? 1 : 0;

  if (id) {
    await pool.query(
      'UPDATE homepage_testimonials SET name = ?, city = ?, quote = ?, item = ?, sort_order = ?, is_active = ? WHERE id = ?',
      [name, city, quote, item, sortOrder, isActive, id]
    );
  } else {
    await pool.query(
      'INSERT INTO homepage_testimonials (name, city, quote, item, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?)',
      [name, city, quote, item, sortOrder, isActive]
    );
  }
  revalidatePath('/');
  revalidatePath('/admin/homepage');
}

export async function deleteTestimonial(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'delete')) return;
  const id = Number(formData.get('id'));
  if (!Number.isInteger(id) || id < 1) throw new Error('A valid testimonial is required.');
  await pool.query('DELETE FROM homepage_testimonials WHERE id = ?', [id]);
  revalidatePath('/');
  revalidatePath('/admin/homepage');
}

export async function saveFaq(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'edit')) return;

  const id = getOptionalContentId(formData);
  const question = getContentFormValue(formData, 'question', 'Question', 500);
  const answer = getContentFormValue(formData, 'answer', 'Answer', 4000);
  const sortOrder = getContentSortOrder(formData);
  const isActive = formData.get('is_active') ? 1 : 0;

  if (id) {
    await pool.query(
      'UPDATE homepage_faqs SET question = ?, answer = ?, sort_order = ?, is_active = ? WHERE id = ?',
      [question, answer, sortOrder, isActive, id]
    );
  } else {
    await pool.query(
      'INSERT INTO homepage_faqs (question, answer, sort_order, is_active) VALUES (?, ?, ?, ?)',
      [question, answer, sortOrder, isActive]
    );
  }
  revalidatePath('/');
  revalidatePath('/admin/homepage');
}

export async function deleteFaq(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'delete')) return;
  const id = Number(formData.get('id'));
  if (!Number.isInteger(id) || id < 1) throw new Error('A valid FAQ is required.');
  await pool.query('DELETE FROM homepage_faqs WHERE id = ?', [id]);
  revalidatePath('/');
  revalidatePath('/admin/homepage');
}

// users


export async function saveUser(formData: FormData) {
  const id = String(formData.get('id') || '').trim();
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const role = String(formData.get('role') || 'customer').trim();
  const password = String(formData.get('password') || '').trim();
  const is_active = formData.get('is_active') === 'on' || formData.get('is_active') === 'true' ? 1 : 0;

  if (!name || !email) {
    throw new Error('Name and email are required.');
  }

  if (!id && !password) {
    throw new Error('Password is required for a new user.');
  }

  const password_hash = password ? await bcrypt.hash(password, 10) : null;

  if (id) {
    await pool.execute(
      password_hash
        ? 'UPDATE users SET name = ?, email = ?, role = ?, password_hash = ?, is_active = ? WHERE id = ?'
        : 'UPDATE users SET name = ?, email = ?, role = ?, is_active = ? WHERE id = ?',
      password_hash
        ? [name, email, role, password_hash, is_active, id]
        : [name, email, role, is_active, id]
    );
  } else {
    await pool.execute(
      'INSERT INTO users (name, email, role, password_hash, is_active) VALUES (?, ?, ?, ?, ?)',
      [name, email, role, password_hash, is_active]
    );
  }

  revalidatePath('/admin/users');
}

export async function deleteUser(formData: FormData) {
  const id = formData.get('id');
  if (!id) return;

  // Replace with your actual DB delete query, e.g.:
  await pool.query('DELETE FROM users WHERE id = ?', [id]);

  revalidatePath('/admin/users');
}


// header settings
export async function saveHeaderSettings(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'edit')) return;

  const announcementText = String(formData.get('announcement_text') ?? '').trim();
  const announcementSecondary = String(formData.get('announcement_secondary') ?? '').trim();
  const showAnnouncement = formData.get('show_announcement') ? '1' : '0';
  const brandName = String(formData.get('brand_name') ?? 'Charmistry').trim() || 'Charmistry';
  const rawNav = String(formData.get('header_nav_json') ?? '').trim();

  let navItems: { label: string; href: string }[] = [];
  if (rawNav) {
    try {
      const parsed = JSON.parse(rawNav);
      if (Array.isArray(parsed)) {
        navItems = parsed
          .map(item => ({
            label: String(item?.label ?? '').trim(),
            href: String(item?.href ?? '').trim(),
          }))
          .filter(item => item.label && item.href);
      }
    } catch {
      return;
    }
  }

  const entries: [string, string][] = [
    ['announcement_text', announcementText],
    ['announcement_secondary', announcementSecondary],
    ['show_announcement', showAnnouncement],
    ['brand_name', brandName],
    ['header_nav_items', JSON.stringify(navItems)],
  ];

  for (const [key, val] of entries) {
    await pool.query(
      'INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)',
      [key, val]
    );
  }

  revalidatePath('/', 'layout');
}

// footer

export async function saveFooterSettings(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'edit')) return;

  const entries: [string, string][] = [
    ['footer_tagline', String(formData.get('footer_tagline') ?? '').trim()],
    ['footer_description', String(formData.get('footer_description') ?? '').trim()],
    ['social_instagram', String(formData.get('social_instagram') ?? '').trim()],
    ['social_facebook', String(formData.get('social_facebook') ?? '').trim()],
    ['social_whatsapp', String(formData.get('social_whatsapp') ?? '').trim()],
    ['contact_location', String(formData.get('contact_location') ?? '').trim()],
    ['contact_support_hours', String(formData.get('contact_support_hours') ?? '').trim()],
    ['contact_email', String(formData.get('contact_email') ?? '').trim()],
    ['contact_phone', String(formData.get('contact_phone') ?? '').trim()],
    ['footer_shop_links', String(formData.get('footer_shop_links') ?? '[]').trim()],
    ['footer_help_links', String(formData.get('footer_help_links') ?? '[]').trim()],
  ];

  for (const [key, val] of entries) {
    await pool.query(
      'INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)',
      [key, val]
    );
  }

  revalidatePath('/', 'layout');
  revalidatePath('/admin/settings');
}
