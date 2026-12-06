'use client';

import React, { useState } from 'react';
import { saveHeaderSettings, saveFooterSettings } from '../actions';
import { Plus, Trash2, Save, ArrowUp, ArrowDown } from 'lucide-react';
import { Field, Switch } from '../ui';
import type { HeaderConfig, HeaderNavItem } from '@/lib/header-types';
import type { FooterConfig, FooterLinkItem } from '@/lib/footer-types';

function LinkListEditor({
  title,
  items,
  setItems,
}: {
  title: string;
  items: FooterLinkItem[];
  setItems: React.Dispatch<React.SetStateAction<FooterLinkItem[]>>;
}) {
  const add = () => setItems(prev => [...prev, { label: '', href: '/' }]);
  const remove = (idx: number) => setItems(prev => prev.filter((_, i) => i !== idx));
  const update = (idx: number, field: keyof FooterLinkItem, val: string) =>
    setItems(prev => prev.map((item, i) => (i === idx ? { ...item, [field]: val } : item)));
  const move = (idx: number, dir: -1 | 1) => {
    const t = idx + dir;
    if (t < 0 || t >= items.length) return;
    setItems(prev => {
      const next = [...prev];
      [next[idx], next[t]] = [next[t], next[idx]];
      return next;
    });
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-3">
        <h3 className="text-sm font-semibold">{title}</h3>
        <button type="button" onClick={add} className="adm-btn adm-btn-ghost adm-btn-sm">
          <Plus className="h-4 w-4" /> Add link
        </button>
      </div>
      {items.map((item, idx) => (
        <div key={idx} className="adm-soft flex flex-wrap items-center gap-2.5 p-3 sm:flex-nowrap">
          <input
            value={item.label}
            onChange={e => update(idx, 'label', e.target.value)}
            placeholder="Label"
            className="adm-input flex-1"
            required
          />
          <input
            value={item.href}
            onChange={e => update(idx, 'href', e.target.value)}
            placeholder="URL (e.g. /products)"
            className="adm-input flex-1"
            required
          />
          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => move(idx, -1)}
              disabled={idx === 0}
              className="adm-icon disabled:opacity-30"
              aria-label="Move up"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => move(idx, 1)}
              disabled={idx === items.length - 1}
              className="adm-icon disabled:opacity-30"
              aria-label="Move down"
            >
              <ArrowDown className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => remove(idx)}
              className="adm-icon adm-icon-danger"
              aria-label="Remove link"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HeaderSettingsClient({
  initialConfig,
  initialFooter,
}: {
  initialConfig: HeaderConfig;
  initialFooter: FooterConfig;
}) {
  const [navItems, setNavItems] = useState<HeaderNavItem[]>(initialConfig.navItems);
  const [shopLinks, setShopLinks] = useState<FooterLinkItem[]>(initialFooter.shopLinks);
  const [helpLinks, setHelpLinks] = useState<FooterLinkItem[]>(initialFooter.helpLinks);
  const [savingHeader, setSavingHeader] = useState(false);
  const [savingFooter, setSavingFooter] = useState(false);

  return (
    <div className="space-y-10">
      <header className="adm-in">
        <h1 className="font-editorial text-[clamp(2.2rem,6vw,3.4rem)] leading-none">Site Settings</h1>
        <p className="adm-dim mt-2.5 text-sm">Manage top bar, header menu, and footer content.</p>
      </header>

      {/* FORM 1: HEADER & TOP BAR */}
      <form
        action={async formData => {
          setSavingHeader(true);
          try {
            await saveHeaderSettings(formData);
            alert('Header settings saved!');
          } finally {
            setSavingHeader(false);
          }
        }}
        className="space-y-6"
      >
        <input type="hidden" name="header_nav_json" value={JSON.stringify(navItems)} />

        <section className="adm-glass space-y-5 p-4 sm:p-6">
          <h2 className="font-editorial text-2xl">Top Bar &amp; Brand</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Brand name" name="brand_name" required defaultValue={initialConfig.brandName} />
            <Field label="Primary announcement" name="announcement_text" defaultValue={initialConfig.announcementText} />
            <Field label="Secondary announcement (desktop)" name="announcement_secondary" defaultValue={initialConfig.announcementSecondary} />
          </div>
          <Switch name="show_announcement" label="Show top announcement bar" defaultChecked={initialConfig.showAnnouncement} />
        </section>

        <section className="adm-glass space-y-4 p-4 sm:p-6">
          <h2 className="font-editorial text-2xl">Header Menu</h2>
          <LinkListEditor title="Main Navigation" items={navItems} setItems={setNavItems} />
        </section>

        <div className="flex justify-end">
          <button type="submit" disabled={savingHeader} className="adm-btn adm-btn-primary">
            <Save className="h-4 w-4" />
            {savingHeader ? 'Saving…' : 'Save header'}
          </button>
        </div>
      </form>

      {/* FORM 2: FOOTER */}
      <form
        action={async formData => {
          setSavingFooter(true);
          try {
            await saveFooterSettings(formData);
            alert('Footer settings saved!');
          } finally {
            setSavingFooter(false);
          }
        }}
        className="space-y-6"
      >
        <input type="hidden" name="footer_shop_links" value={JSON.stringify(shopLinks)} />
        <input type="hidden" name="footer_help_links" value={JSON.stringify(helpLinks)} />

        <section className="adm-glass space-y-5 p-4 sm:p-6">
          <h2 className="font-editorial text-2xl">Footer Text &amp; Contact</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Tagline" name="footer_tagline" defaultValue={initialFooter.tagline} />
            <Field label="Location" name="contact_location" defaultValue={initialFooter.location} />
            <Field label="Support hours" name="contact_support_hours" defaultValue={initialFooter.supportHours} />
            <Field label="Email" name="contact_email" type="email" defaultValue={initialFooter.email} />
            <Field label="Phone" name="contact_phone" defaultValue={initialFooter.phone} />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium opacity-75">Footer description</label>
            <textarea
              name="footer_description"
              rows={3}
              defaultValue={initialFooter.description}
              className="adm-input w-full"
            />
          </div>
        </section>

        <section className="adm-glass space-y-5 p-4 sm:p-6">
          <h2 className="font-editorial text-2xl">Social Links</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Instagram URL" name="social_instagram" type="url" defaultValue={initialFooter.instagram} placeholder="https://instagram.com/..." />
            <Field label="Facebook URL" name="social_facebook" type="url" defaultValue={initialFooter.facebook} placeholder="https://facebook.com/..." />
            <Field label="WhatsApp URL" name="social_whatsapp" type="url" defaultValue={initialFooter.whatsapp} placeholder="https://wa.me/..." />
          </div>
        </section>

        <section className="adm-glass space-y-6 p-4 sm:p-6">
          <h2 className="font-editorial text-2xl">Footer Columns</h2>
          <LinkListEditor title="Shop Links" items={shopLinks} setItems={setShopLinks} />
          <LinkListEditor title="Help Links" items={helpLinks} setItems={setHelpLinks} />
        </section>

        <div className="flex justify-end">
          <button type="submit" disabled={savingFooter} className="adm-btn adm-btn-primary">
            <Save className="h-4 w-4" />
            {savingFooter ? 'Saving…' : 'Save footer'}
          </button>
        </div>
      </form>
    </div>
  );
}