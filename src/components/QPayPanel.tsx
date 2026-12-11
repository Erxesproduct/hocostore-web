'use client';

import { CheckCircle2, Clock, QrCode, Smartphone } from 'lucide-react';
import { formatMNT } from '@/lib/erxes';
import type { QPayInvoice } from '@/lib/qpay';

interface QPayPanelProps {
  invoice: QPayInvoice;
  isPaid: boolean;
  onConfirmPayment: () => void;
}

export function QPayPanel({ invoice, isPaid, onConfirmPayment }: QPayPanelProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900 text-white">
            <QrCode className="h-4 w-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900">QPay төлбөр</h4>
            <p className="text-[11px] text-slate-500">Нэхэмжлэх: {invoice.invoiceId}</p>
          </div>
        </div>
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
            invoice.mode === 'live'
              ? 'bg-emerald-100 text-emerald-700'
              : 'bg-amber-100 text-amber-800'
          }`}
        >
          {invoice.mode === 'live' ? 'Live erxes' : 'Sandbox тест'}
        </span>
      </div>

      <div className="mt-4 flex flex-col items-center rounded-xl border border-slate-200 bg-white p-4">
        <svg
          viewBox="0 0 120 120"
          className="h-36 w-36 text-slate-900"
          aria-label="QPay QR код"
        >
          <rect width="120" height="120" fill="#ffffff" />
          <rect x="8" y="8" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
          <rect x="16" y="16" width="12" height="12" fill="currentColor" />
          <rect x="84" y="8" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
          <rect x="92" y="16" width="12" height="12" fill="currentColor" />
          <rect x="8" y="84" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="6" />
          <rect x="16" y="92" width="12" height="12" fill="currentColor" />
          <path
            d="M46 12h8v8h-8zm16 0h12v8H62zm-16 16h16v8H46zm24 0h6v16h-6zM12 46h8v16h-8zm16 8h12v8H28zm20-8h16v8H48zm24 8h16v8H72zm24-8h12v16H96zM46 66h8v16h-8zm16 4h20v8H62zm28 0h16v12H90zM46 92h12v16H46zm20-4h8v20h-8zm16 8h12v12H82zm18-6h8v18h-8z"
            fill="currentColor"
          />
          <rect x="47" y="47" width="26" height="26" rx="5" fill="#e11d48" />
          <text x="60" y="64" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">
            Q
          </text>
        </svg>

        <div className="mt-3 text-center">
          <div className="text-lg font-extrabold text-slate-900">
            {formatMNT(invoice.amountMnt)}
          </div>
          <div className="mt-1 flex items-center justify-center gap-1 text-[11px] text-slate-500">
            <Clock className="h-3.5 w-3.5" />
            <span>Хүчинтэй хугацаа: {invoice.expiresAt} хүртэл</span>
          </div>
        </div>
      </div>

      <div className="mt-3">
        <div className="mb-2 flex items-center gap-1.5 text-[11px] font-medium text-slate-600">
          <Smartphone className="h-3.5 w-3.5" />
          <span>Банкны апп-аар шууд төлөх:</span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {invoice.bankApps.map((bank) => (
            <a
              key={bank.id}
              href={`${bank.deepLinkScheme}?qPay_QRcode=${encodeURIComponent(invoice.qrPayload)}`}
              className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-center text-[11px] font-semibold text-slate-700 transition-colors hover:border-rose-500 hover:text-rose-600"
            >
              {bank.shortName}
            </a>
          ))}
        </div>
      </div>

      {isPaid ? (
        <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-semibold text-white">
          <CheckCircle2 className="h-4 w-4" />
          <span>QPay төлбөр амжилттай баталгаажлаа</span>
        </div>
      ) : (
        <button
          type="button"
          onClick={onConfirmPayment}
          className="mt-4 w-full cursor-pointer rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-rose-700"
        >
          Төлбөр шалгах / Баталгаажуулах
        </button>
      )}
    </div>
  );
}
