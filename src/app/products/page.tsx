'use client';

import { Suspense, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal } from 'lucide-react';
import { ProductCard } from '@/components/ProductCard';
import { useStore } from '@/context/StoreContext';
import { CATEGORIES, PRODUCTS, type CategoryId } from '@/data/catalog';

type SortMode = 'featured' | 'price-asc' | 'price-desc';

function ProductsCatalogInner() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') as CategoryId | null;
  const { addToCart, setSelectedProduct } = useStore();

  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(
    initialCategory && CATEGORIES.some((c) => c.id === initialCategory)
      ? initialCategory
      : 'all',
  );
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortMode>('featured');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === 'all' || p.categoryId === selectedCategory;
      const textMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (sort === 'price-asc') {
      return [...list].sort((a, b) => a.priceMnt - b.priceMnt);
    }
    if (sort === 'price-desc') {
      return [...list].sort((a, b) => b.priceMnt - a.priceMnt);
    }
    return list;
  }, [selectedCategory, query, sort]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="text-xs font-bold tracking-wider text-rose-600 uppercase">
            HOCO Каталог
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
            Бүх бүтээгдэхүүн
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Нийт {filtered.length} бүтээгдэхүүн харагдаж байна · 30,000₮-с дээш УБ үнэгүй хүргэлт
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Нэр эсвэл код хайх..."
              className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-3 pl-9 text-xs outline-none focus:border-slate-900"
            />
          </div>

          <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2">
            <SlidersHorizontal className="h-3.5 w-3.5 text-slate-500" />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortMode)}
              aria-label="Эрэмбэлэх"
              className="cursor-pointer bg-transparent text-xs font-semibold text-slate-700 outline-none"
            >
              <option value="featured">Онцлох</option>
              <option value="price-asc">Үнэ: Бага → Их</option>
              <option value="price-desc">Үнэ: Их → Бага</option>
            </select>
          </div>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory('all')}
          className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-colors ${
            selectedCategory === 'all'
              ? 'bg-slate-900 text-white'
              : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-900'
          }`}
        >
          Бүгд ({PRODUCTS.length})
        </button>

        {CATEGORIES.map((cat) => {
          const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
          const active = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`cursor-pointer rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                active
                  ? 'bg-rose-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-700 hover:border-slate-900'
              }`}
            >
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="mt-12 rounded-3xl border border-slate-200 bg-white p-12 text-center">
          <p className="text-sm font-bold text-slate-900">
            Таны хайлтад тохирох бүтээгдэхүүн олдсонгүй.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
            }}
            className="mt-4 cursor-pointer rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white"
          >
            Шүүлтүүр цэвэрлэх
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={addToCart}
              onSelect={setSelectedProduct}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-4 py-16 text-center text-sm text-slate-500">
          Бүтээгдэхүүнүүдийг ачаалж байна...
        </div>
      }
    >
      <ProductsCatalogInner />
    </Suspense>
  );
}
