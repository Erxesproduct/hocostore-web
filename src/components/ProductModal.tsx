'use client';

import { CheckCircle2, ShieldCheck, ShoppingBag, Truck, X } from 'lucide-react';
import { getCategoryName, type Product } from '@/data/catalog';
import { formatMNT } from '@/lib/erxes';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-900 hover:text-white"
          aria-label="Хаах"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="flex items-center justify-center bg-slate-50 p-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.imageUrl}
            alt={product.name}
            className="max-h-80 w-full object-contain"
          />
        </div>

        <div className="flex flex-col p-6 md:p-8">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-semibold text-rose-600">
              {getCategoryName(product.categoryId)}
            </span>
            <span className="text-xs text-slate-400">SKU: {product.sku}</span>
          </div>

          <h3 className="mt-3 text-xl font-bold text-slate-900">{product.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {product.shortDesc}
          </p>

          <ul className="mt-4 space-y-2">
            {product.specs.map((spec) => (
              <li key={spec} className="flex items-center gap-2 text-xs text-slate-700">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                <span>{spec}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 grid grid-cols-2 gap-2 rounded-2xl bg-slate-50 p-3 text-[11px] text-slate-600">
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-rose-600" />
              <span>HOCO албан ёсны баталгаа</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Truck className="h-4 w-4 text-cyan-600" />
              <span>30,000₮+ үнэгүй хүргэлт</span>
            </div>
          </div>

          <div className="mt-auto flex items-center justify-between gap-4 pt-6">
            <div>
              {product.originalPriceMnt && (
                <div className="text-xs text-slate-400 line-through">
                  {formatMNT(product.originalPriceMnt)}
                </div>
              )}
              <div className="text-2xl font-extrabold text-slate-900">
                {formatMNT(product.priceMnt)}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-rose-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-rose-700"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Сагсанд нэмэх</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
