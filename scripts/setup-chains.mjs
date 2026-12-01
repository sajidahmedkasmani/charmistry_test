import 'dotenv/config';
import mysql from 'mysql2/promise';

async function main() {
  const c = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  const [cols] = await c.query('SHOW COLUMNS FROM chains');
  const names = new Set(cols.map((x) => x.Field));

  const alters = [
    ['color_name', "ALTER TABLE chains ADD COLUMN color_name VARCHAR(60) NOT NULL DEFAULT '18K Gold Plated'"],
    ['color_hex', "ALTER TABLE chains ADD COLUMN color_hex VARCHAR(20) NOT NULL DEFAULT '#d4af37'"],
    ['design_style', "ALTER TABLE chains ADD COLUMN design_style VARCHAR(40) NOT NULL DEFAULT 'cable'"],
    ['sizes', "ALTER TABLE chains ADD COLUMN sizes VARCHAR(60) NOT NULL DEFAULT 'S,M,L'"],
    ['description', 'ALTER TABLE chains ADD COLUMN description VARCHAR(255) NULL'],
  ];

  for (const [col, sql] of alters) {
    if (!names.has(col)) {
      await c.query(sql);
      console.log('Added column:', col);
    }
  }

  const [cnt] = await c.query('SELECT COUNT(*) as n FROM chains');
  if (cnt[0].n === 0) {
    const seed = [
      ['Classic Cable Chain', 'classic-cable-gold', 950, 0, null, 1, '18K Gold Plated', '#d4af37', 'cable', 'S,M,L', 'Timeless dainty cable links with mirror gold finish'],
      ['Classic Cable Chain', 'classic-cable-silver', 850, 0, null, 1, 'Sterling Silver', '#cfd6e0', 'cable', 'S,M,L', 'Cool rhodium-plated silver links for everyday wear'],
      ['Paperclip Link Chain', 'paperclip-gold', 1150, 150, null, 1, '18K Gold Plated', '#d4af37', 'paperclip', 'S,M,L', 'Modern elongated paperclip links in warm 18K gold'],
      ['Paperclip Link Chain', 'paperclip-rose-gold', 1150, 150, null, 1, 'Rose Gold', '#dfa195', 'paperclip', 'S,M,L', 'Blush rose-gold paperclip links with luminous sheen'],
      ['Chunky Curb Chain', 'curb-silver', 1250, 200, null, 1, 'Sterling Silver', '#cfd6e0', 'curb', 'S,M,L', 'Bold diamond-cut curb links built to hold up to 9 charms'],
      ['Freshwater Pearl & Gold', 'pearl-gold-beaded', 1450, 250, null, 1, 'Pearl & Gold', '#f4ebd9', 'beaded', 'S,M,L', 'Lustrous faux freshwater pearls spaced with 18K gold beads'],
      ['Midnight Obsidian Curb', 'obsidian-curb', 1200, 150, null, 1, 'Black Rhodium', '#3c414e', 'curb', 'S,M,L', 'Edgy gunmetal-black curb chain for statement charms'],
    ];
    await c.query(
      'INSERT INTO chains (name, slug, base_price, extra_price, image_url, is_active, color_name, color_hex, design_style, sizes, description) VALUES ?',
      [seed]
    );
    console.log('Seeded 7 chains.');
  } else {
    console.log('Chains already present:', cnt[0].n);
  }

  const [rows] = await c.query('SELECT id, name, color_name, color_hex, design_style, sizes, base_price, extra_price FROM chains');
  console.table(rows);
  await c.end();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
