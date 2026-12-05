import 'server-only';
import { pool } from '@/lib/db';
import { DEFAULT_HEADER_CONFIG, type HeaderConfig, type HeaderNavItem } from './header-types';

export { DEFAULT_HEADER_CONFIG, type HeaderConfig, type HeaderNavItem };

function parseNavItems(raw: string | undefined): HeaderNavItem[] | null {
  if (!raw || !raw.trim()) return null;
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    const cleaned = parsed
      .map(item => ({
        label: String(item?.label ?? item?.name ?? item?.title ?? '').trim(),
        href: String(item?.href ?? item?.url ?? item?.path ?? '').trim(),
      }))
      .filter(item => item.label && item.href);
    return cleaned.length > 0 ? cleaned : null;
  } catch {
    return null;
  }
}

export async function getHeaderData(): Promise<HeaderConfig> {
  try {
    const [rows]: any = await pool.query(
      "SELECT setting_key, setting_value FROM site_settings WHERE setting_key IN ('announcement_text', 'announcement_secondary', 'show_announcement', 'brand_name', 'header_nav_items')"
    );

    const map = new Map<string, string>();
    for (const r of Array.isArray(rows) ? rows : []) {
      map.set(String(r.setting_key), String(r.setting_value ?? ''));
    }

    const dbNav = parseNavItems(map.get('header_nav_items'));

    return {
      announcementText: map.get('announcement_text') || DEFAULT_HEADER_CONFIG.announcementText,
      announcementSecondary: map.get('announcement_secondary') || DEFAULT_HEADER_CONFIG.announcementSecondary,
      showAnnouncement: map.has('show_announcement')
        ? map.get('show_announcement') === '1' || map.get('show_announcement') === 'true'
        : DEFAULT_HEADER_CONFIG.showAnnouncement,
      brandName: map.get('brand_name') || DEFAULT_HEADER_CONFIG.brandName,
      navItems: dbNav ?? DEFAULT_HEADER_CONFIG.navItems,
    };
  } catch (err) {
    console.error('[getHeaderData] error:', err);
    return DEFAULT_HEADER_CONFIG;
  }
}