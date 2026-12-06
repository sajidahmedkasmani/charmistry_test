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