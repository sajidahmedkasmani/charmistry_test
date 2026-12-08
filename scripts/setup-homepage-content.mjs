import 'dotenv/config';
import mysql from 'mysql2/promise';

const testimonials = [
  ['Areeba K.', 'Lahore', 'I built my paperclip bracelet with five charms and it arrived in a velvet box, every charm exactly where I placed it.', 'Custom bracelet, size M'],
  ['Zoya M.', 'Karachi', 'Wore my silver curb bracelet all summer, humidity and all. No tarnish so far, and the size S fits perfectly.', 'Chunky curb silver, size S'],
  ['Hira S.', 'Islamabad', 'Ordered the kundan choker and a pearl bracelet for my sister’s birthday. It felt like opening a boutique order.', 'Kundan choker and pearl bracelet'],
];

const faqs = [
  ['Will the jewelry tarnish or turn my skin green?', 'Our pieces use tarnish-resistant 18K gold, rose gold and rhodium plating over stainless steel and brass. Keep them away from perfume and harsh chemicals and the shine lasts much longer.'],
  ['How do I choose between sizes S, M and L?', 'S fits 15–16 cm wrists, M fits 17–18 cm and L fits 19–20 cm. Every custom chain also comes with a 2 cm adjustable extender.'],
  ['Will my charms arrive in the order I designed?', 'Yes. Our studio receives a diagram of your bracelet with the chain finish, link style, size and the left-to-right position of every charm, and we assemble it exactly that way.'],
  ['How long does delivery take, and how do I pay?', 'Custom bracelets are assembled within 24 hours and delivered in about 2 days. You pay in cash when the parcel arrives, anywhere in Pakistan.'],
];

async function main() {
  const connection = process.env.DATABASE_URL
    ? await mysql.createConnection(process.env.DATABASE_URL)
    : await mysql.createConnection({
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT || 3306),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
      });

  try {
    await connection.query(`
      CREATE TABLE IF NOT EXISTS homepage_testimonials (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(120) NOT NULL,
        city VARCHAR(120) NOT NULL,
        quote TEXT NOT NULL,
        item VARCHAR(255) NOT NULL,
        sort_order INT UNSIGNED NOT NULL DEFAULT 0,
        is_active TINYINT(1) NOT NULL DEFAULT 1,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        KEY homepage_testimonials_display_idx (is_active, sort_order, id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);
    await connection.query(`
      CREATE TABLE IF NOT EXISTS homepage_faqs (
        id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
        question VARCHAR(500) NOT NULL,
        answer TEXT NOT NULL,
        sort_order INT UNSIGNED NOT NULL DEFAULT 0,
        is_active TINYINT(1) NOT NULL DEFAULT 1,
        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
        KEY homepage_faqs_display_idx (is_active, sort_order, id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
    `);

    const [[testimonialCount]] = await connection.query('SELECT COUNT(*) AS count FROM homepage_testimonials');
    if (Number(testimonialCount.count) === 0) {
      for (const [index, testimonial] of testimonials.entries()) {
        await connection.execute(
          'INSERT INTO homepage_testimonials (name, city, quote, item, sort_order) VALUES (?, ?, ?, ?, ?)',
          [...testimonial, index + 1]
        );
      }
    }

    const [[faqCount]] = await connection.query('SELECT COUNT(*) AS count FROM homepage_faqs');
    if (Number(faqCount.count) === 0) {
      for (const [index, faq] of faqs.entries()) {
        await connection.execute(
          'INSERT INTO homepage_faqs (question, answer, sort_order) VALUES (?, ?, ?)',
          [...faq, index + 1]
        );
      }
    }

    console.log('Homepage testimonial and FAQ tables are ready.');
  } finally {
    await connection.end();
  }
}

main().catch(error => {
  console.error('Could not set up homepage content tables:', error);
  process.exitCode = 1;
});
