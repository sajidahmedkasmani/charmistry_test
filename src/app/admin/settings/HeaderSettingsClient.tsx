'use client';

import React, { useState } from 'react';
import { saveHeaderSettings } from '../actions';
import { Plus, Trash2, Save, ArrowUp, ArrowDown } from 'lucide-react';
import { Field, Switch } from '../ui';
import type { HeaderConfig, HeaderNavItem } from '@/lib/header-types';

export default function HeaderSettingsClient({
  initialConfig,
}: {
  initialConfig: HeaderConfig;
}) {
  const [navItems, setNavItems] = useState<HeaderNavItem[]>(initialConfig.navItems);
  const [saving, setSaving] = useState(false);

  const addItem = () => {
    setNavItems(prev => [...prev, { label: '', href: '/' }]);
  };

  const removeItem = (index: number) => {
    setNavItems(prev => prev.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof HeaderNavItem, value: string) => {
    setNavItems(prev =>
      prev.map((item, i) => (i === index ? { ...item, [field]: value } : item))
    );
  };

  const moveItem = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= navItems.length) return;
    setNavItems(prev => {
      const next = [...prev];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  return (
    <div>
      <header className="adm-in mb-6 sm:mb-8">
        <h1 className="font-editorial text-[clamp(2.2rem,6vw,3.4rem)] leading-none">Site Settings</h1>
        <p className="adm-dim mt-2.5 text-sm">Manage top announcement bar, brand title, and header menu links.</p>
      </header>

      <form
        action={async formData => {
          setSaving(true);
          try {
            await saveHeaderSettings(formData);
            alert('Settings saved!');
          } finally {
            setSaving(false);
          }
        }}
        className="space-y-6"
      >
        <input type="hidden" name="header_nav_json" value={JSON.stringify(navItems)} />

        {/* Top Bar & Brand */}
        <section className="adm-glass space-y-5 p-4 sm:p-6">
          <h2 className="font-editorial text-2xl">Top Bar &amp; Brand</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              label="Brand name"
              name="brand_name"
              required
              defaultValue={initialConfig.brandName}
              placeholder="Charmistry"
            />
            <Field
              label="Primary announcement"
              name="announcement_text"
              defaultValue={initialConfig.announcementText}
              placeholder="Best Artificial Jewelry in Pakistan now"
            />
            <Field
              label="Secondary announcement (desktop)"
              name="announcement_secondary"
              defaultValue={initialConfig.announcementSecondary}
              placeholder="Cash on delivery across Pakistan"
            />
          </div>

          <Switch
            name="show_announcement"
            label="Show top announcement bar"
            defaultChecked={initialConfig.showAnnouncement}
          />
        </section>

        {/* Navigation Menu */}
        <section className="adm-glass space-y-4 p-4 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-editorial text-2xl">Header Menu</h2>
            <button type="button" onClick={addItem} className="adm-btn adm-btn-ghost adm-btn-sm">
              <Plus className="h-4 w-4" /> Add link
            </button>
          </div>

          <div className="space-y-2.5">
            {navItems.map((item, idx) => (
              <div key={idx} className="adm-soft flex flex-wrap items-center gap-2.5 p-3 sm:flex-nowrap">
                <input
                  value={item.label}
                  onChange={e => updateItem(idx, 'label', e.target.value)}
                  placeholder="Label (e.g. Shop)"
                  className="adm-input flex-1"
                  required
                />
                <input
                  value={item.href}
                  onChange={e => updateItem(idx, 'href', e.target.value)}
                  placeholder="URL (e.g. /shop)"
                  className="adm-input flex-1"
                  required
                />
                <div className="flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => moveItem(idx, -1)}
                    disabled={idx === 0}
                    className="adm-icon disabled:opacity-30"
                    aria-label="Move up"
                  >
                    <ArrowUp className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveItem(idx, 1)}
                    disabled={idx === navItems.length - 1}
                    className="adm-icon disabled:opacity-30"
                    aria-label="Move down"
                  >
                    <ArrowDown className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(idx)}
                    className="adm-icon adm-icon-danger"
                    aria-label="Remove link"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <div className="flex justify-end">
          <button type="submit" disabled={saving} className="adm-btn adm-btn-primary">
            <Save className="h-4 w-4" />
            {saving ? 'Saving…' : 'Save settings'}
          </button>
        </div>
      </form>
    </div>
  );
}