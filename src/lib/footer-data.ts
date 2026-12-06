import 'server-only';
import { pool } from '@/lib/db';
import { SITE } from '@/lib/site-config';

export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterConfig {
  brandName: string;
  tagline: string;
  description: string;
  instagram: string;
  facebook: string;
  whatsapp: string;
  location: string;
  supportHours: string;
  email: string;
  phone: string;
  shopLinks: FooterLinkItem[];
  helpLinks: FooterLinkItem[];
}

const DEFAULT_SHOP_LINKS: FooterLinkItem[] = [
  { label: 'All jewelry', href: '/products' },
  { label: 'New arrivals', href: '/#new' },
  { label: 'Customize yourself', href: '/customize' },
];

const DEFAULT_HELP_LINKS: FooterLinkItem[] = [
  { label: 'FAQs', href: '/#faq' },
  { label: 'Track your order', href: '/track-order' },
  { label: 'Shipping Policy', href: '/shipping-policy' },
];

function parseLinks(raw: string | undefined, fallback: FooterLinkItem[]): FooterLinkItem[] {
  if (!raw || !raw.trim()) return fallback;
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return fallback;
    const cleaned = parsed
      .map(item => ({
        label: String(item?.label ?? '').trim(),
        href: String(item?.href ?? '').trim(),
      }))
      .filter(item => item.label && item.href);
    return cleaned.length > 0 ? cleaned : fallback;
  } catch {
    return fallback;
  }
}

export async function getFooterData(): Promise<FooterConfig> {
  const fallback: FooterConfig = {
    brandName: SITE.name,
    tagline: SITE.tagline,
    description:
      'Tarnish-resistant plating, gentle on skin, and a charm bar where you design your own bracelet.',
    instagram: SITE.instagram ?? '',
    facebook: SITE.facebook ?? '',
    whatsapp: SITE.whatsapp ?? '',
    location: 'Karachi, Pakistan',
    supportHours: '24/7 Support.',
    email: SITE.email ?? '',
    phone: SITE.phone ?? '',
    shopLinks: DEFAULT_SHOP_LINKS,
    helpLinks: DEFAULT_HELP_LINKS,
  };

  try {
    const [rows]: any = await pool.query(
      `SELECT setting_key, setting_value FROM site_settings WHERE setting_key IN (
        'brand_name', 'footer_tagline', 'footer_description',
        'social_instagram', 'social_facebook', 'social_whatsapp',
        'contact_location', 'contact_support_hours', 'contact_email', 'contact_phone',
        'footer_shop_links', 'footer_help_links'
      )`
    );

    const map = new Map<string, string>();
    for (const r of Array.isArray(rows) ? rows : []) {
      map.set(String(r.setting_key), String(r.setting_value ?? ''));
    }

    return {
      brandName: map.get('brand_name') || fallback.brandName,
      tagline: map.get('footer_tagline') || fallback.tagline,
      description: map.get('footer_description') || fallback.description,
      instagram: map.get('social_instagram') ?? fallback.instagram,
      facebook: map.get('social_facebook') ?? fallback.facebook,
      whatsapp: map.get('social_whatsapp') ?? fallback.whatsapp,
      location: map.get('contact_location') || fallback.location,
      supportHours: map.get('contact_support_hours') || fallback.supportHours,
      email: map.get('contact_email') ?? fallback.email,
      phone: map.get('contact_phone') ?? fallback.phone,
      shopLinks: parseLinks(map.get('footer_shop_links'), fallback.shopLinks),
      helpLinks: parseLinks(map.get('footer_help_links'), fallback.helpLinks),
    };
  } catch (err) {
    console.error('[getFooterData] error:', err);
    return fallback;
  }
}