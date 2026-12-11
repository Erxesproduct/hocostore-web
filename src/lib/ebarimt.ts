import { getErxesConfig } from '@/lib/erxes';

export type EBarimtRecipientType = 'individual' | 'organization';

export interface EBarimtSelection {
  type: EBarimtRecipientType;
  orgTin: string;
  orgName: string;
}

export interface EBarimtReceipt {
  ddtd: string;
  lottery?: string;
  recipientType: EBarimtRecipientType;
  orgTin?: string;
  orgName?: string;
  issuedAt: string;
  subtotalMnt: number;
  vatMnt: number;
  deliveryFeeMnt: number;
  totalMnt: number;
  mode: 'live' | 'sandbox';
}

export function isValidMongolianTin(tin: string): boolean {
  return /^\d{7}$/.test(tin.trim());
}

export function buildEBarimtReceipt(params: {
  orderNumber: string;
  selection: EBarimtSelection;
  subtotalMnt: number;
  deliveryFeeMnt: number;
}): EBarimtReceipt {
  const cfg = getErxesConfig();
  const totalMnt = params.subtotalMnt + params.deliveryFeeMnt;
  const vatMnt = Math.round(totalMnt / 11);
  const digits = params.orderNumber.replace(/\D/g, '').padEnd(10, '7').slice(0, 10);
  const ddtd = `30261211${digits}009925`;
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  const seed = Number(digits.slice(-4)) || 2797;
  const lottery =
    params.selection.type === 'individual'
      ? `${letters[seed % letters.length]}${letters[(seed + 5) % letters.length]} ${String(
          10000000 + ((seed * 7919) % 89999999),
        )}`
      : undefined;

  return {
    ddtd,
    lottery,
    recipientType: params.selection.type,
    orgTin:
      params.selection.type === 'organization'
        ? params.selection.orgTin.trim()
        : undefined,
    orgName:
      params.selection.type === 'organization'
        ? params.selection.orgName.trim() || 'Байгууллага'
        : undefined,
    issuedAt: new Date().toLocaleString('mn-MN'),
    subtotalMnt: params.subtotalMnt,
    vatMnt,
    deliveryFeeMnt: params.deliveryFeeMnt,
    totalMnt,
    mode: cfg.isLiveConnected && cfg.ebarimtEnabled ? 'live' : 'sandbox',
  };
}
