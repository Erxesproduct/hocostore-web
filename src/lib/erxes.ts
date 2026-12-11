export interface ErxesStorefrontConfig {
  apiUrl: string;
  posToken: string;
  qpayPaymentId: string;
  ebarimtEnabled: boolean;
  isLiveConnected: boolean;
}

export function getErxesConfig(): ErxesStorefrontConfig {
  const apiUrl = process.env.NEXT_PUBLIC_ERXES_API_URL ?? '';
  const posToken = process.env.NEXT_PUBLIC_ERXES_POS_TOKEN ?? '';
  const qpayPaymentId = process.env.NEXT_PUBLIC_ERXES_QPAY_PAYMENT_ID ?? '';
  const ebarimtEnabled =
    (process.env.NEXT_PUBLIC_ERXES_EBARIMT_ENABLED ?? 'true') !== 'false';

  return {
    apiUrl,
    posToken,
    qpayPaymentId,
    ebarimtEnabled,
    isLiveConnected: Boolean(apiUrl && posToken),
  };
}

export function formatMNT(amount: number): string {
  return `${Math.round(amount).toLocaleString('en-US')}₮`;
}
