import { pool } from './db';
import type { Category, Product, Charm, Chain, HeroVideo } from './types';
import { FAQS, TESTIMONIALS, type FAQ, type Testimonial } from './home-content';

function isMissingTable(error: unknown): boolean {
  return typeof error === 'object' && error !== null && 'code' in error && error.code === 'ER_NO_SUCH_TABLE';
}

export async function getCategories(): Promise<Category[]> {
  const [rows] = await pool.query('SELECT * FROM categories ORDER BY id ASC');
  return rows as Category[];
}

export async function getProducts(filters?: { category?: string; featured?: boolean; search?: string }): Promise<Product[]> {
  let sql = `
    SELECT p.*, c.name AS category_name, c.slug AS category_slug
    FROM products p
    LEFT JOIN categories c ON p.category_id = c.id
    WHERE p.is_active = 1
  `;
  const params: (string | number)[] = [];
  if (filters?.category) {
    sql += ' AND c.slug = ?';
    params.push(filters.category);
  }
  if (filters?.featured) {
    sql += ' AND p.is_featured = 1';
  }
  if (filters?.search) {
    sql += ' AND (p.name LIKE ? OR p.description LIKE ?)';
    const like = `%${filters.search}%`;
    params.push(like, like);
  }
  sql += ' ORDER BY p.is_featured DESC, p.created_at DESC';
  const [rows] = await pool.query(sql, params);
  return rows as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const [rows] = await pool.query(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug
     FROM products p
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.slug = ? AND p.is_active = 1`,
    [slug]
  );
  return (rows as Product[])[0] ?? null;
}

export async function getRelatedProducts(categoryId: number | null, excludeId: number): Promise<Product[]> {
  if (!categoryId) return [];
  const [rows] = await pool.query(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug
     FROM products p
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.is_active = 1 AND p.category_id = ? AND p.id != ?
     ORDER BY p.is_featured DESC, p.id DESC LIMIT 4`,
    [categoryId, excludeId]
  );
  return rows as Product[];
}

export async function getCharms(): Promise<Charm[]> {
  const [rows] = await pool.query('SELECT * FROM charms WHERE is_active = 1 ORDER BY id ASC');
  return rows as Charm[];
}

export async function getChains(): Promise<Chain[]> {
  const [rows] = await pool.query('SELECT * FROM chains WHERE is_active = 1 ORDER BY base_price ASC, id ASC');
  return rows as Chain[];
}

// ---------- Homepage ----------
export async function getLatestProducts(limit = 10): Promise<Product[]> {
  const [rows] = await pool.query(
    `SELECT p.*, c.name AS category_name, c.slug AS category_slug
     FROM products p
     LEFT JOIN categories c ON p.category_id = c.id
     WHERE p.is_active = 1
     ORDER BY p.created_at DESC, p.id DESC
     LIMIT ?`,
    [limit]
  );
  return rows as Product[];
}

// The two helpers below never throw: if the homepage migration has not been run yet
// the storefront still renders (text hero, preview image) instead of crashing.
export async function getHeroVideos(onlyActive = true): Promise<HeroVideo[]> {
  try {
    const [rows] = await pool.query(
      `SELECT * FROM hero_videos ${onlyActive ? 'WHERE is_active = 1' : ''} ORDER BY sort_order ASC, id ASC`
    );
    return rows as HeroVideo[];
  } catch {
    return [];
  }
}

export async function getSiteSettings(): Promise<Record<string, string>> {
  try {
    const [rows]: any = await pool.query('SELECT setting_key, setting_value FROM site_settings');
    const out: Record<string, string> = {};
    for (const r of rows) if (r.setting_value) out[r.setting_key] = r.setting_value;
    return out;
  } catch {
    return {};
  }
}

export async function getTestimonials(onlyActive = true): Promise<Testimonial[]> {
  try {
    const [rows] = await pool.query(
      `SELECT id, name, city, quote, item, sort_order, is_active FROM homepage_testimonials ${onlyActive ? 'WHERE is_active = 1' : ''} ORDER BY sort_order ASC, id ASC`
    );
    return rows as Testimonial[];
  } catch (error) {
    if (isMissingTable(error)) return onlyActive ? TESTIMONIALS : [];
    throw error;
  }
}

export async function getFaqs(onlyActive = true): Promise<FAQ[]> {
  try {
    const [rows] = await pool.query(
      `SELECT id, question AS q, answer AS a, sort_order, is_active FROM homepage_faqs ${onlyActive ? 'WHERE is_active = 1' : ''} ORDER BY sort_order ASC, id ASC`
    );
    return rows as FAQ[];
  } catch (error) {
    if (isMissingTable(error)) return onlyActive ? FAQS : [];
    throw error;
  }
}
