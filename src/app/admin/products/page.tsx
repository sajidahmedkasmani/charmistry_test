import { pool } from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import ProductsClient from './ProductsClient';

export default async function ProductsAdmin() {
  await requireAuth('admin');
  const [cats]: any = await pool.query('SELECT * FROM categories ORDER BY name');
  const [products]: any = await pool.query(
    'SELECT p.*, c.name as cat_name FROM products p LEFT JOIN categories c ON p.category_id = c.id ORDER BY p.id DESC'
  );

  return <ProductsClient products={products} categories={cats} />;
}