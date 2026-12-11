import { getErxesConfig } from '@/lib/erxes';

export interface QPayBankApp {
  id: string;
  name: string;
  shortName: string;
  deepLinkScheme: string;
}

export interface QPayInvoice {
  invoiceId: string;
  orderNumber: string;
  amountMnt: number;
  qrPayload: string;
  mode: 'live' | 'sandbox';
  paymentProviderIdConfigured: boolean;
  expiresAt: string;
  bankApps: QPayBankApp[];
}

export const MONGOLIAN_QPAY_BANKS: QPayBankApp[] = [
  { id: 'khan', name: 'Khan Bank', shortName: 'Хаан банк', deepLinkScheme: 'khanbank://q' },
  { id: 'golomt', name: 'Golomt Bank', shortName: 'Голомт', deepLinkScheme: 'socialpay-payment://q' },
  { id: 'tdb', name: 'TDB Online', shortName: 'ХХБ', deepLinkScheme: 'tdbwallet://q' },
  { id: 'state', name: 'State Bank', shortName: 'Төрийн банк', deepLinkScheme: 'statebankmongolia://q' },
  { id: 'xac', name: 'XacBank', shortName: 'ХасБанк', deepLinkScheme: 'xacbank://q' },
  { id: 'mbank', name: 'M Bank', shortName: 'М банк', deepLinkScheme: 'mbank://q' },
  { id: 'monpay', name: 'MonPay', shortName: 'MonPay', deepLinkScheme: 'monpay://q' },
  { id: 'most', name: 'Most Money', shortName: 'Most', deepLinkScheme: 'most://q' },
];

export function createQPayInvoice(params: {
  orderNumber: string;
  amountMnt: number;
}): QPayInvoice {
  const cfg = getErxesConfig();
  const isLive = Boolean(cfg.isLiveConnected && cfg.qpayPaymentId);
  const cleanOrder = params.orderNumber.replace(/[^A-Z0-9]/gi, '');
  const invoiceId = `QPAY-${cleanOrder}`;
  const expires = new Date(Date.now() + 15 * 60 * 1000).toLocaleTimeString('mn-MN', {
    hour: '2-digit',
    minute: '2-digit',
  });

  return {
    invoiceId,
    orderNumber: params.orderNumber,
    amountMnt: params.amountMnt,
    qrPayload: `qpay://hocostore.mn/invoice/${invoiceId}?amount=${Math.round(params.amountMnt)}`,
    mode: isLive ? 'live' : 'sandbox',
    paymentProviderIdConfigured: Boolean(cfg.qpayPaymentId),
    expiresAt: expires,
    bankApps: MONGOLIAN_QPAY_BANKS,
  };
}
