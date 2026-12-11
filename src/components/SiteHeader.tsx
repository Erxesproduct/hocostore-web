'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BatteryCharging, Headphones, PlugZap, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';

const NAV_LINKS = [
  { href: '/', label: 'Нүүр' },
  { href: '/products', label: 'Бүтээгдэхүүн' },
  { href: '/about', label: 'Бидний тухай' },
];

const PRODUCT_SHORTCUTS = [
  { href: '/products?category=power-banks', label: 'Power Bank', icon: BatteryCharging },
  { href: '/products?category=audio', label: 'Спикер & Чихэвч', icon: Headphones },
  { href: '/products?category=chargers-cables', label: 'Цэнэглэгч & Кабель', icon: PlugZap },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { totalItems, openCart } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={BRAND.logoUrl}
            alt={BRAND.name}
            className="h-10 w-10 rounded-xl border border-slate-200 object-cover"
          />
          <div>
            <div className="text-sm font-extrabold tracking-tight text-slate-900">
              {BRAND.name}
            </div>
            <div className="text-[11px] font-medium text-slate-500">
              HOCO Mongolia Official
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Үндсэн цэс">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {link.label}
              </Link>
            );
          })}

          <span className="mx-2 h-5 w-px bg-slate-200" aria-hidden="true" />

          {PRODUCT_SHORTCUTS.map((shortcut) => {
            const Icon = shortcut.icon;
            return (
              <Link
                key={shortcut.href}
                href={shortcut.href}
                className="inline-flex items-center gap-1.5 rounded-xl bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-rose-50 hover:text-rose-600"
              >
                <Icon className="h-3.5 w-3.5 text-rose-600" />
                <span>{shortcut.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={openCart}
            className="relative inline-flex cursor-pointer items-center gap-2 rounded-xl bg-rose-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-rose-700"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Сагс</span>
            {totalItems > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] font-extrabold text-rose-600">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet nav + product shortcuts */}
      <nav
        className="flex items-center gap-1.5 overflow-x-auto border-t border-slate-100 px-4 py-2 lg:hidden"
        aria-label="Мобайл цэс"
      >
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                active ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
        {PRODUCT_SHORTCUTS.map((shortcut) => (
          <Link
            key={shortcut.href}
            href={shortcut.href}
            className="shrink-0 rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700"
          >
            {shortcut.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
