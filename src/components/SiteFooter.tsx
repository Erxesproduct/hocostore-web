import Link from 'next/link';
import { Mail, MapPin, Phone, QrCode, Receipt, ShieldCheck } from 'lucide-react';
import { BRAND } from '@/data/brand';

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={BRAND.logoUrl}
              alt={BRAND.name}
              className="h-11 w-11 rounded-xl border border-slate-700 object-cover"
            />
            <div>
              <div className="text-base font-extrabold text-white">{BRAND.name}</div>
              <div className="text-xs text-slate-400">{BRAND.tagline}</div>
            </div>
          </div>

          <p className="mt-4 max-w-md text-xs leading-relaxed text-slate-400">
            Гар утас, компьютер, машины болон ухаалаг технологийн HOCO брэндийн 749+
            нэр төрлийн бүтээгдэхүүнийг бөөний болон жижиглэнгийн үнээр шуурхай хүргэж байна.
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-slate-200">
              <QrCode className="h-3.5 w-3.5 text-rose-500" />
              QPay төлбөр
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-slate-200">
              <Receipt className="h-3.5 w-3.5 text-emerald-400" />
              eBarimt НӨАТ
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-[11px] font-semibold text-slate-200">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
              100% Оригинал HOCO
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-wider text-white uppercase">
            Цэс
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Нүүр хуудас
              </Link>
            </li>
            <li>
              <Link href="/products" className="transition-colors hover:text-white">
                Бүх бүтээгдэхүүн
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition-colors hover:text-white">
                Бидний тухай & Бөөний захиалга
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-bold tracking-wider text-white uppercase">
            Холбоо барих
          </h3>
          <ul className="mt-4 space-y-2.5 text-xs">
            <li className="flex items-center gap-2">
              <Phone className="h-3.5 w-3.5 text-rose-500" />
              <a href={`tel:${BRAND.phoneRaw}`} className="hover:text-white">
                {BRAND.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-3.5 w-3.5 text-rose-500" />
              <a href={`mailto:${BRAND.email}`} className="hover:text-white">
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
              <span>{BRAND.address}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-900">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-4 py-5 text-[11px] text-slate-500 sm:flex-row sm:px-6 lg:px-10">
          <span>© 2026 {BRAND.name} ({BRAND.domain}). Бүх эрх хуулиар хамгаалагдсан.</span>
          <span>Powered by erxes 3.0 e-Commerce</span>
        </div>
      </div>
    </footer>
  );
}
