'use client';

import { Eye, ShoppingBag } from 'lucide-react';
import { getCategoryName, type Product } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onSelect: (product: Product) => void;
}

export function ProductCard({ product, onAddToCart, onSelect }: ProductCardProps) {
  const discountPct =
    product.originalPriceMnt && product.originalPriceMnt > product.priceMnt
      ? Math.round(
          ((product.originalPriceMnt - product.priceMnt) / product.originalPriceMnt) *
            100,
        )
      : null;

  return (
    <article className="card-hover group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
      <div className="relative aspect-square overflow-hidden bg-slate-50 p-4">
        <button
          type="button"
          onClick={() => onSelect(product)}
          className="block h-full w-full cursor-pointer text-left"
          aria-label={`${product.name} дэлгэрэнгүй харах`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.imageUrl}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </button>

        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="rounded-full bg-slate-900/90 px-2.5 py-1 text-[11px] font-semibold tracking-wide text-white backdrop-blur-sm">
              {product.badge}
            </span>
          )}
          {discountPct && (
            <span className="rounded-full bg-rose-600 px-2.5 py-1 text-[11px] font-bold text-white">
              -{discountPct}%
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="absolute right-3 bottom-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white/95 text-slate-700 opacity-0 shadow-sm transition-all group-hover:opacity-100 hover:border-slate-900 hover:bg-slate-900 hover:text-white"
          title="Дэлгэрэнгүй харах"
        >
          <Eye className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-[11px] font-semibold tracking-wider text-rose-600 uppercase">
          {getCategoryName(product.categoryId)}
        </span>

        <button
          type="button"
          onClick={() => onSelect(product)}
          className="mt-1 line-clamp-2 cursor-pointer text-left text-sm font-semibold text-slate-900 transition-colors hover:text-rose-600"
        >
          {product.name}
        </button>

        <p className="mt-1.5 line-clamp-2 text-xs text-slate-500">
          {product.shortDesc}
        </p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-4">
          <div>
            {product.originalPriceMnt && (
              <div className="text-xs text-slate-400 line-through">
                {formatMNT(product.originalPriceMnt)}
              </div>
            )}
            <div className="text-base font-bold text-slate-900">
              {formatMNT(product.priceMnt)}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-rose-600"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Сагслах</span>
          </button>
        </div>
      </div>
    </article>
  );
}
