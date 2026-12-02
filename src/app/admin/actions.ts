'use server';

import { pool } from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import bcrypt from 'bcryptjs';
import { setSession, clearSession, requireAuth, can } from '@/lib/auth';
import { unlink } from 'node:fs/promises';
import path from 'node:path';
import { UPLOAD_DIR } from '@/lib/uploads';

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
    material: String(formData.get('material') ?? '') || null,
    plating: String(formData.get('plating') ?? '') || null,
    is_featured: formData.get('is_featured') ? 1 : 0,
    is_active: formData.get('is_active') ? 1 : 0,
  };

  if (id) {
    await pool.query(
      `UPDATE products SET category_id=?, name=?, slug=?, description=?, price=?, image_url=?, material=?, plating=?, is_featured=?, is_active=? WHERE id=?`,
      [...Object.values(data), id]
    );
  } else {
    await pool.query(
      `INSERT INTO products (category_id, name, slug, description, price, image_url, material, plating, is_featured, is_active) VALUES (?,?,?,?,?,?,?,?,?,?)`,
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
  revalidatePath('/');
}

export async function deleteCharm(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'delete')) return;
  await pool.query('DELETE FROM charms WHERE id = ?', [Number(formData.get('id'))]);
  revalidatePath('/admin/charms');
  revalidatePath('/charm-bar');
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

  const data = {
    name: rawName,
    slug: rawSlug,
    base_price: Number(formData.get('base_price')) || 0,
    extra_price: Number(formData.get('extra_price')) || 0,
    image_url: String(formData.get('image_url') ?? '').trim() || null,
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
  revalidatePath('/');
}

export async function deleteChain(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'delete')) return;
  await pool.query('DELETE FROM chains WHERE id = ?', [Number(formData.get('id'))]);
  revalidatePath('/admin/chains');
  revalidatePath('/charm-bar');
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


// ---------- Homepage media and newsletter administration ----------
function cleanMediaUrl(raw: string): string | null {
  const value = raw.trim();
  if (/^\/media\/[a-zA-Z0-9._-]+$/.test(value)) return value;
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && url.hostname) return url.toString();
  } catch {
    // Invalid URL.
  }
  return null;
}

async function removeUploadedMedia(url: string) {
  if (!url.startsWith('/media/')) return;
  const filename = path.basename(url);
  if (!filename || filename === '.' || filename === '..' || filename !== url.slice('/media/'.length)) return;
  const [[usage]]: any = await pool.query(
    `SELECT
       (SELECT COUNT(*) FROM hero_videos WHERE url = ?) +
       (SELECT COUNT(*) FROM site_settings WHERE setting_value = ?) AS total`,
    [url, url]
  );
  if (Number(usage?.total ?? 0) > 0) return;
  try {
    await unlink(path.join(UPLOAD_DIR, filename));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error;
  }
}

function refreshHomepage() {
  revalidatePath('/');
  revalidatePath('/admin/homepage');
}

export async function addHeroVideo(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'edit')) return;
  const url = cleanMediaUrl(String(formData.get('url') ?? ''));
  if (!url) return;
  const [[row]]: any = await pool.query('SELECT COALESCE(MAX(sort_order), 0) + 1 AS next_order FROM hero_videos');
  await pool.query(
    'INSERT INTO hero_videos (url, sort_order, is_active) VALUES (?, ?, 1)',
    [url, Number(row.next_order)]
  );
  refreshHomepage();
}

export async function toggleHeroVideo(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'edit')) return;
  const id = Number(formData.get('id'));
  if (!Number.isSafeInteger(id) || id < 1) return;
  await pool.query('UPDATE hero_videos SET is_active = 1 - is_active WHERE id = ?', [id]);
  refreshHomepage();
}

export async function moveHeroVideo(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'edit')) return;
  const id = Number(formData.get('id'));
  const direction = formData.get('dir') === 'up' ? -1 : 1;
  if (!Number.isSafeInteger(id) || id < 1) return;
  const [rows]: any = await pool.query('SELECT id FROM hero_videos ORDER BY sort_order ASC, id ASC');
  const ids: number[] = rows.map((row: { id: number }) => Number(row.id));
  const index = ids.indexOf(id);
  const next = index + direction;
  if (index < 0 || next < 0 || next >= ids.length) return;
  [ids[index], ids[next]] = [ids[next], ids[index]];
  for (let i = 0; i < ids.length; i++) {
    await pool.query('UPDATE hero_videos SET sort_order = ? WHERE id = ?', [i + 1, ids[i]]);
  }
  refreshHomepage();
}

export async function deleteHeroVideo(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'delete')) return;
  const id = Number(formData.get('id'));
  if (!Number.isSafeInteger(id) || id < 1) return;
  const [[row]]: any = await pool.query('SELECT url FROM hero_videos WHERE id = ?', [id]);
  await pool.query('DELETE FROM hero_videos WHERE id = ?', [id]);
  if (row?.url) await removeUploadedMedia(String(row.url));
  refreshHomepage();
}

export async function saveCustomizeImage(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'edit')) return;
  const url = cleanMediaUrl(String(formData.get('url') ?? ''));
  if (!url) return;
  const [[old]]: any = await pool.query(
    "SELECT setting_value FROM site_settings WHERE setting_key = 'customize_image'"
  );
  await pool.query(
    `INSERT INTO site_settings (setting_key, setting_value) VALUES ('customize_image', ?)
     ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
    [url]
  );
  if (old?.setting_value && old.setting_value !== url) await removeUploadedMedia(String(old.setting_value));
  refreshHomepage();
}

export async function removeCustomizeImage() {
  const me = await requireAuth('admin');
  if (!can(me, 'delete')) return;
  const [[old]]: any = await pool.query(
    "SELECT setting_value FROM site_settings WHERE setting_key = 'customize_image'"
  );
  await pool.query("DELETE FROM site_settings WHERE setting_key = 'customize_image'");
  if (old?.setting_value) await removeUploadedMedia(String(old.setting_value));
  refreshHomepage();
}

export async function deleteSubscriber(formData: FormData) {
  const me = await requireAuth('admin');
  if (!can(me, 'delete')) return;
  const id = Number(formData.get('id'));
  if (!Number.isSafeInteger(id) || id < 1) return;
  await pool.query('DELETE FROM newsletter_subscribers WHERE id = ?', [id]);
  revalidatePath('/admin/subscribers');
}
