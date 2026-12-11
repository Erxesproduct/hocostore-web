'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Phone, ShoppingBag, Zap } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';

const NAV_LINKS = [
  { href: '/', label: 'Нүүр' },
  { href: '/products', label: 'Бүтээгдэхүүн' },
  { href: '/about', label: 'Бидний тухай' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { totalItems, openCart } = useStore();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="bg-slate-950 text-[11px] text-slate-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1.5">
            <Zap className="h-3 w-3 text-rose-500" />
            <span>
              {BRAND.tagline} · 30,000₮-с дээш УБ хот дотор ҮНЭГҮЙ хүргэлт
            </span>
          </div>
          <a
            href={`tel:${BRAND.phoneRaw}`}
            className="hidden items-center gap-1 font-semibold text-white hover:text-rose-400 sm:inline-flex"
          >
            <Phone className="h-3 w-3" />
            <span>{BRAND.phone}</span>
          </a>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5">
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

        <nav className="hidden items-center gap-1 md:flex" aria-label="Үндсэн цэс">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {link.label}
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

      <nav
        className="flex items-center justify-center gap-2 border-t border-slate-100 px-4 py-2 md:hidden"
        aria-label="Мобайл цэс"
      >
        {NAV_LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                active ? 'bg-slate-900 text-white' : 'text-slate-600'
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
