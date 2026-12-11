'use client';

import { Building2, Receipt, User } from 'lucide-react';
import { isValidMongolianTin, type EBarimtSelection } from '@/lib/ebarimt';

interface EBarimtSelectorProps {
  value: EBarimtSelection;
  onChange: (next: EBarimtSelection) => void;
}

export function EBarimtSelector({ value, onChange }: EBarimtSelectorProps) {
  const tinValid = value.type === 'individual' || isValidMongolianTin(value.orgTin);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
        <Receipt className="h-4 w-4 text-rose-600" />
        <span>И-Баримт (eBarimt)</span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onChange({ ...value, type: 'individual' })}
          className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
            value.type === 'individual'
              ? 'border-slate-900 bg-slate-900 text-white'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'
          }`}
        >
          <User className="h-3.5 w-3.5" />
          <span>Хувь хүн</span>
        </button>

        <button
          type="button"
          onClick={() => onChange({ ...value, type: 'organization' })}
          className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors ${
            value.type === 'organization'
              ? 'border-slate-900 bg-slate-900 text-white'
              : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400'
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          <span>Байгууллага</span>
        </button>
      </div>

      {value.type === 'organization' && (
        <div className="mt-3 space-y-2.5">
          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-600">
              Байгууллагын регистр (7 оронтой ТТД)
            </label>
            <input
              type="text"
              inputMode="numeric"
              maxLength={7}
              value={value.orgTin}
              onChange={(e) =>
                onChange({ ...value, orgTin: e.target.value.replace(/\D/g, '').slice(0, 7) })
              }
              placeholder="Жишээ: 5012345"
              className={`w-full rounded-xl border px-3 py-2 text-xs outline-none ${
                value.orgTin.length > 0 && !tinValid
                  ? 'border-rose-500 bg-rose-50/40'
                  : 'border-slate-200 focus:border-slate-900'
              }`}
            />
            {value.orgTin.length > 0 && !tinValid && (
              <p className="mt-1 text-[11px] text-rose-600">
                7 оронтой тоон регистр оруулна уу.
              </p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-600">
              Байгууллагын нэр
            </label>
            <input
              type="text"
              value={value.orgName}
              onChange={(e) => onChange({ ...value, orgName: e.target.value })}
              placeholder="Жишээ: Хоко Трейд ХХК"
              className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-slate-900"
            />
          </div>
        </div>
      )}
    </div>
  );
}
