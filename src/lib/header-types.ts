export interface HeaderNavItem {
  label: string;
  href: string;
}

export interface HeaderConfig {
  announcementText: string;
  announcementSecondary: string;
  showAnnouncement: boolean;
  brandName: string;
  navItems: HeaderNavItem[];
}

export const DEFAULT_HEADER_CONFIG: HeaderConfig = {
  announcementText: 'Best Artificial Jewelry in Pakistan now',
  announcementSecondary: 'Cash on delivery across Pakistan',
  showAnnouncement: true,
  brandName: 'Charmistry',
  navItems: [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: 'About us', href: '/about-us' },
    { label: 'Contact us', href: '/contact-us' },
  ],
};