import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  Phone,
  QrCode,
  Receipt,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { BRAND } from '@/data/brand';
import { DELIVERY_ZONES, FREE_DELIVERY_THRESHOLD_MNT } from '@/data/delivery';
import { formatMNT } from '@/lib/erxes';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10">
      <div className="tech-grid-bg rounded-3xl bg-slate-950 p-8 text-white sm:p-12">
        <span className="inline-block rounded-full bg-rose-600/20 px-3 py-1 text-xs font-bold text-rose-400">
          Бидний тухай
        </span>
        <h1 className="mt-3 text-3xl font-extrabold sm:text-4xl">
          {BRAND.name} — {BRAND.tagline}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300">
          Бид олон улсын HOCO брэндийн гар утас, компьютер, машины болон ухаалаг
          технологийн 749+ нэр төрлийн бүтээгдэхүүнийг Монгол улсын хэрэглэгч,
          дэлгүүр болон байгууллагуудад албан ёсны чанарын баталгаатайгаар бөөний
          болон жижиглэнгийн үнээр хүргэн ажилладаг.
        </p>
      </div>

      {/* Contact & Delivery Grid */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <h2 className="text-base font-extrabold text-slate-900">Холбоо барих</h2>
          <ul className="mt-4 space-y-3 text-xs text-slate-600">
            <li className="flex items-center gap-3">
              <Phone className="h-4 w-4 text-rose-600" />
              <a href={`tel:${BRAND.phoneRaw}`} className="font-semibold text-slate-900">
                {BRAND.phone}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-rose-600" />
              <a href={`mailto:${BRAND.email}`} className="font-semibold text-slate-900">
                {BRAND.email}
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Clock className="h-4 w-4 text-rose-600" />
              <span>{BRAND.workingHours}</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
              <span>{BRAND.address}</span>
            </li>
          </ul>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-6 lg:col-span-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base font-extrabold text-slate-900">
              Хүргэлтийн бүс ба тариф
            </h2>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-700">
              {formatMNT(FREE_DELIVERY_THRESHOLD_MNT)}+ УБ үнэгүй
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {DELIVERY_ZONES.map((zone) => (
              <div
                key={zone.id}
                className="rounded-2xl border border-slate-200/80 bg-slate-50 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">{zone.name}</span>
                  <span className="text-xs font-extrabold text-rose-600">
                    {zone.feeMnt === 0 ? 'Үнэгүй' : formatMNT(zone.feeMnt)}
                  </span>
                </div>
                <div className="mt-1 text-[11px] font-medium text-slate-600">
                  {zone.eta}
                </div>
                <p className="mt-1 text-[11px] text-slate-500">{zone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment & eBarimt Highlights */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <QrCode className="h-6 w-6 text-rose-600" />
          <h3 className="mt-3 text-sm font-bold text-slate-900">QPay шуурхай төлбөр</h3>
          <p className="mt-1 text-xs text-slate-500">
            Монголын бүх банкны апп-аар QR код уншуулж төлбөрөө шууд баталгаажуулна.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <Receipt className="h-6 w-6 text-emerald-600" />
          <h3 className="mt-3 text-sm font-bold text-slate-900">eBarimt цахим баримт</h3>
          <p className="mt-1 text-xs text-slate-500">
            Хувь хүн сугалааны дугаартай, байгууллага 7 оронтой ТТД-ээр НӨАТ-ийн баримт авна.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <ShieldCheck className="h-6 w-6 text-cyan-600" />
          <h3 className="mt-3 text-sm font-bold text-slate-900">Чанар ба баталгаа</h3>
          <p className="mt-1 text-xs text-slate-500">
            HOCO брэндийн үйлдвэрийн баталгаат бүтээгдэхүүн, шалгаж хүлээлгэн өгнө.
          </p>
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 rounded-2xl bg-slate-900 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-rose-600"
        >
          <Truck className="h-4 w-4" />
          <span>Онлайн захиалга хийх</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
