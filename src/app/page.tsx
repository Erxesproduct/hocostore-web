'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BatteryCharging,
  Car,
  Headphones,
  Megaphone,
  Percent,
  Phone,
  PlugZap,
  Radio,
  Shield,
  Sparkles,
} from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { useStore } from '@/context/StoreContext';
import { BRAND } from '@/data/brand';
import { CATEGORIES, PRODUCTS, type CategoryId } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';

const CATEGORY_ICONS: Record<CategoryId, typeof BatteryCharging> = {
  'power-banks': BatteryCharging,
  audio: Headphones,
  'chargers-cables': PlugZap,
  'smart-stream': Radio,
  'auto-gaming': Car,
  protection: Shield,
};

const BROADCAST_ITEMS = [
  '⚡ HOCO 65W PD Power Bank & GaN цэнэглэгчүүд шинээр ирлээ',
  '🚚 30,000₮-с дээш захиалгад Улаанбаатар хот дотор ҮНЭГҮЙ хүргэлт',
  '🔥 Онцгой хямдралтай HOCO загварууд хязгаартай тоогоор',
  '💳 QPay бүх банк & eBarimt (Хувь хүн / Байгууллага) шууд олгоно',
  '📦 Бөөний захиалга & хамтын ажиллагаа: 9925-2797',
];

export default function HomePage() {
  const { addToCart, setSelectedProduct } = useStore();
  const [showAllPopular, setShowAllPopular] = useState(false);

  const discountedProducts = PRODUCTS.filter(
    (p) => Boolean(p.originalPriceMnt && p.originalPriceMnt > p.priceMnt),
  );
  const allPopularProducts = PRODUCTS.filter(
    (p) => !(p.originalPriceMnt && p.originalPriceMnt > p.priceMnt),
  );
  const visiblePopularProducts = showAllPopular
    ? allPopularProducts
    : allPopularProducts.slice(0, 12);

  const heroMain = PRODUCTS[0]; // Hoco Q64 Polaris 65W Power Bank
  const heroSecondary = PRODUCTS[2]; // Hoco HT1 Pro Speaker

  return (
    <div className="pb-16">
      {/* Hero Section */}
      <section className="tech-grid-bg relative overflow-hidden bg-gradient-to-br from-[#0f2942] via-[#1b3a6b] to-[#1e1b4b] text-white">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-rose-300 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-rose-400" />
              <span>HOCO брэндийн албан ёсны бөөний & жижиглэн худалдаа</span>
            </div>

            <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Ухаалаг технологи,{' '}
              <span className="bg-gradient-to-r from-rose-400 via-rose-500 to-cyan-400 bg-clip-text text-transparent">
                найдвартай цэнэг
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              65W түргэн цэнэглэгч, 20,000mAh Power bank, Bluetooth спикер, TWS чихэвч,
              Find My байршил тогтоогч зэрэг <strong>{BRAND.catalogTotalCount}+</strong>{' '}
              оригинал HOCO бүтээгдэхүүнийг QPay болон eBarimt-тай шууд захиалаарай.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-600/25 transition-all hover:bg-rose-500"
              >
                <span>Бүтээгдэхүүн үзэх</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/15"
              >
                <span>Бөөний үнийн санал</span>
              </Link>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <div className="text-xl font-extrabold text-white sm:text-2xl">749+</div>
                <div className="text-[11px] text-slate-400">HOCO нэр төрөл</div>
              </div>
              <div>
                <div className="text-xl font-extrabold text-white sm:text-2xl">30,000₮+</div>
                <div className="text-[11px] text-slate-400">УБ үнэгүй хүргэлт</div>
              </div>
              <div>
                <div className="text-xl font-extrabold text-white sm:text-2xl">QPay</div>
                <div className="text-[11px] text-slate-400">& eBarimt шууд</div>
              </div>
            </div>
          </div>

          {/* Hero Flagship Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5">
            {[heroMain, heroSecondary].map((item) => (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition-all hover:border-rose-400/50 hover:bg-white/15"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
                    {item.badge}
                  </span>
                  <span className="text-[11px] font-medium text-slate-300">
                    {item.sku}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProduct(item)}
                  className="my-4 flex aspect-square w-full cursor-pointer items-center justify-center rounded-2xl bg-white p-4"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                  />
                </button>

                <h2 className="line-clamp-2 text-xs font-bold text-white">
                  {item.name}
                </h2>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-base font-extrabold text-rose-400">
                    {formatMNT(item.priceMnt)}
                  </span>
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="cursor-pointer rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-slate-950 transition-colors hover:bg-rose-500 hover:text-white"
                  >
                    + Сагс
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Live Broadcast Ticker */}
      <section
        aria-label="Зарлал мэдээлэл"
        className="border-y border-rose-500/20 bg-gradient-to-r from-rose-600 via-rose-500 to-slate-900 text-white"
      >
        <div className="mx-auto flex max-w-[1440px] items-center overflow-hidden px-4 py-2.5 sm:px-6 lg:px-10">
          <div className="mr-4 flex shrink-0 items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-extrabold tracking-wide uppercase backdrop-blur-sm">
            <Megaphone className="h-3.5 w-3.5 text-amber-300" />
            <span>Шуурхай мэдээ</span>
          </div>
          <div className="relative flex-1 overflow-hidden">
            <div className="broadcast-track gap-10">
              {[...BROADCAST_ITEMS, ...BROADCAST_ITEMS].map((msg, idx) => (
                <span
                  key={idx}
                  className="shrink-0 text-xs font-semibold tracking-wide text-white/95"
                >
                  {msg}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="mx-auto mt-12 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-rose-600 uppercase">
              Ангилал
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Хэрэгцээт дагалдах хэрэгслээ сонго
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden items-center gap-1 text-xs font-bold text-slate-700 hover:text-rose-600 sm:inline-flex"
          >
            <span>Бүх ангилал</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
            return (
              <Link
                key={cat.id}
                href={`/products?category=${cat.id}`}
                className="card-hover group flex flex-col items-start rounded-2xl border border-slate-200/80 bg-white/90 p-4 backdrop-blur-sm hover:border-slate-900"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-900 transition-colors group-hover:bg-rose-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="mt-3 text-sm font-bold text-slate-900">{cat.name}</div>
                <div className="mt-0.5 text-[11px] text-slate-500">{count} бүтээгдэхүүн</div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Separate Discounted Items Section */}
      <section className="mx-auto mt-14 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="rounded-3xl border border-rose-200/70 bg-gradient-to-br from-rose-50/90 via-white/95 to-cyan-50/60 p-6 shadow-sm sm:p-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                <Percent className="h-3 w-3" />
                Онцгой хямдрал
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Хямдралтай бүтээгдэхүүн
              </h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-white px-4 py-2 text-xs font-bold text-rose-600 transition-colors hover:bg-rose-600 hover:text-white"
            >
              <span>Бүгдийг үзэх</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {discountedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={addToCart}
                onSelect={setSelectedProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Non-Discounted Products */}
      <section className="mx-auto mt-16 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold tracking-wider text-rose-600 uppercase">
              Онцлох бүтээгдэхүүн
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Эрэлттэй загварууд
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-slate-900 transition-colors hover:border-slate-900"
          >
            <span>Бүгдийг үзэх ({PRODUCTS.length})</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {visiblePopularProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
              onSelect={setSelectedProduct}
            />
          ))}
        </div>

        {!showAllPopular && allPopularProducts.length > 12 && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllPopular(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-900 shadow-sm transition-colors hover:border-slate-900 hover:bg-slate-900 hover:text-white"
            >
              <span>Үлдсэн {allPopularProducts.length - 12} бүтээгдэхүүнийг харах</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </section>

      {/* Wholesale CTA Banner */}
      <section className="mx-auto mt-16 max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="tech-grid-bg overflow-hidden rounded-3xl bg-slate-950 p-8 text-white sm:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-rose-600/20 px-3 py-1 text-xs font-bold text-rose-400">
                B2B & Бөөний худалдаа
              </span>
              <h2 className="mt-3 text-2xl font-extrabold sm:text-3xl">
                Дэлгүүр, байгууллагад HOCO бөөний үнээр нийлүүлнэ
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Байгууллагын НӨАТ-тэй eBarimt падаан, тогтмол нийлүүлэлт, бөөний тусгай
                хөнгөлөлтийн талаар бидэнтэй шууд холбогдоорой.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={`tel:${BRAND.phoneRaw}`}
                className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-rose-500 hover:text-white"
              >
                <Phone className="h-4 w-4" />
                <span>{BRAND.phone}</span>
              </a>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                <span>Дэлгэрэнгүй</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
