import { pool } from './db';
import type { Category, Product, Charm, Chain } from './types';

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
