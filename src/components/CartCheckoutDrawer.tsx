'use client';

import { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { EBarimtReceiptCard } from '@/components/EBarimtReceiptCard';
import { EBarimtSelector } from '@/components/EBarimtSelector';
import { OrderStatusTracker } from '@/components/OrderStatusTracker';
import { ProductModal } from '@/components/ProductModal';
import { QPayPanel } from '@/components/QPayPanel';
import { useStore } from '@/context/StoreContext';
import {
  calculateDeliveryFee,
  DELIVERY_ZONES,
  FREE_DELIVERY_THRESHOLD_MNT,
  type DeliveryZoneId,
} from '@/data/delivery';
import {
  buildEBarimtReceipt,
  isValidMongolianTin,
  type EBarimtSelection,
} from '@/lib/ebarimt';
import { formatMNT } from '@/lib/erxes';
import { createQPayInvoice, type QPayInvoice } from '@/lib/qpay';

type DrawerStep = 'cart' | 'checkout' | 'payment' | 'receipt';

export function CartCheckoutDrawer() {
  const {
    items,
    subtotalMnt,
    isCartOpen,
    closeCart,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    selectedProduct,
    setSelectedProduct,
    lastOrder,
    setLastOrder,
    advanceLastOrderStatus,
  } = useStore();

  const [step, setStep] = useState<DrawerStep>('cart');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [zoneId, setZoneId] = useState<DeliveryZoneId>('ub-central');
  const [ebarimt, setEbarimt] = useState<EBarimtSelection>({
    type: 'individual',
    orgTin: '',
    orgName: '',
  });
  const [pendingOrderNumber, setPendingOrderNumber] = useState('');
  const [pendingInvoice, setPendingInvoice] = useState<QPayInvoice | null>(null);
  const [formError, setFormError] = useState('');

  const deliveryFeeMnt = calculateDeliveryFee(zoneId, subtotalMnt);
  const grandTotalMnt = subtotalMnt + deliveryFeeMnt;
  const remainingForFree = Math.max(0, FREE_DELIVERY_THRESHOLD_MNT - subtotalMnt);

  const handleProceedToPayment = () => {
    setFormError('');
    if (!customerName.trim() || !phone.trim()) {
      setFormError('Нэр болон холбогдох утасны дугаараа оруулна уу.');
      return;
    }
    if (zoneId !== 'pickup' && !address.trim()) {
      setFormError('Хүргэлтийн хаягаа дэлгэрэнгүй оруулна уу.');
      return;
    }
    if (ebarimt.type === 'organization' && !isValidMongolianTin(ebarimt.orgTin)) {
      setFormError('Байгууллагын 7 оронтой ТТД-г зөв оруулна уу.');
      return;
    }

    const orderNum = `HOCO-${Date.now().toString().slice(-6)}`;
    const invoice = createQPayInvoice({
      orderNumber: orderNum,
      amountMnt: grandTotalMnt,
    });
    setPendingOrderNumber(orderNum);
    setPendingInvoice(invoice);
    setStep('payment');
  };

  const handleConfirmQPay = () => {
    if (!pendingInvoice) return;
    const receipt = buildEBarimtReceipt({
      orderNumber: pendingOrderNumber,
      selection: ebarimt,
      subtotalMnt,
      deliveryFeeMnt,
    });

    setLastOrder({
      orderNumber: pendingOrderNumber,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: zoneId === 'pickup' ? 'Өөрөө авах (9925-2797)' : address.trim(),
      zoneId,
      items: [...items],
      subtotalMnt,
      deliveryFeeMnt,
      totalMnt: grandTotalMnt,
      qpayInvoice: pendingInvoice,
      receipt,
      status: 'paid',
    });
    clearCart();
    setStep('receipt');
  };

  return (
    <>
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Сагс болон захиалга"
          onClick={closeCart}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="flex items-center gap-2">
                {(step === 'checkout' || step === 'payment') && (
                  <button
                    type="button"
                    onClick={() => setStep(step === 'payment' ? 'checkout' : 'cart')}
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100"
                    aria-label="Буцах"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <h2 className="text-base font-bold text-slate-900">
                  {step === 'cart' && 'Миний сагс'}
                  {step === 'checkout' && 'Хүргэлт & eBarimt'}
                  {step === 'payment' && 'QPay төлбөр'}
                  {step === 'receipt' && 'Захиалгын баримт'}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeCart}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                aria-label="Хаах"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5">
              {step === 'cart' && (
                <>
                  {items.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-14 text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                        <ShoppingBag className="h-7 w-7" />
                      </div>
                      <h3 className="mt-4 text-sm font-bold text-slate-900">
                        Таны сагс хоосон байна
                      </h3>
                      <p className="mt-1 max-w-xs text-xs text-slate-500">
                        HOCO брэндийн цэнэглэгч, спикер, чихэвч болон дагалдах хэрэгслүүдээс сонгоорой.
                      </p>
                      {lastOrder && (
                        <button
                          type="button"
                          onClick={() => setStep('receipt')}
                          className="mt-5 cursor-pointer rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-slate-900"
                        >
                          Сүүлийн захиалга харах ({lastOrder.orderNumber})
                        </button>
                      )}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="rounded-xl bg-slate-900 px-3.5 py-2.5 text-xs text-white">
                        {remainingForFree === 0 ? (
                          <span className="flex items-center gap-1.5 text-emerald-400">
                            <Truck className="h-4 w-4" />
                            Улаанбаатар хот дотор ҮНЭГҮЙ хүргэлтийн эрх нээгдлээ!
                          </span>
                        ) : (
                          <span>
                            Дахин{' '}
                            <strong className="text-rose-400">
                              {formatMNT(remainingForFree)}
                            </strong>{' '}
                            нэмбэл УБ дотор хүргэлт үнэгүй!
                          </span>
                        )}
                      </div>

                      <ul className="space-y-3">
                        {items.map(({ product, quantity }) => (
                          <li
                            key={product.id}
                            className="flex gap-3 rounded-2xl border border-slate-200 p-3"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={product.imageUrl}
                              alt={product.name}
                              className="h-16 w-16 shrink-0 rounded-xl bg-slate-50 object-contain p-1"
                            />
                            <div className="min-w-0 flex-1">
                              <div className="line-clamp-2 text-xs font-semibold text-slate-900">
                                {product.name}
                              </div>
                              <div className="mt-1 text-xs font-bold text-rose-600">
                                {formatMNT(product.priceMnt)}
                              </div>

                              <div className="mt-2 flex items-center justify-between">
                                <div className="inline-flex items-center rounded-lg border border-slate-200">
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(product.id, -1)}
                                    className="flex h-7 w-7 cursor-pointer items-center justify-center text-slate-600 hover:bg-slate-100"
                                    aria-label="Тоо хасах"
                                  >
                                    <Minus className="h-3 w-3" />
                                  </button>
                                  <span className="px-2.5 text-xs font-semibold">
                                    {quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => updateQuantity(product.id, 1)}
                                    className="flex h-7 w-7 cursor-pointer items-center justify-center text-slate-600 hover:bg-slate-100"
                                    aria-label="Тоо нэмэх"
                                  >
                                    <Plus className="h-3 w-3" />
                                  </button>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => removeItem(product.id)}
                                  className="cursor-pointer text-slate-400 hover:text-rose-600"
                                  aria-label="Устгах"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </div>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              )}

              {step === 'checkout' && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-slate-200 p-4">
                    <h3 className="text-sm font-bold text-slate-900">Хүлээн авагч</h3>
                    <div className="mt-3 space-y-2.5">
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Таны нэр *"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-slate-900"
                      />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Утасны дугаар (ж: 99252797) *"
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-slate-900"
                      />
                      {zoneId !== 'pickup' && (
                        <textarea
                          rows={2}
                          value={address}
                          onChange={(e) => setAddress(e.target.value)}
                          placeholder="Хүргэлтийн дэлгэрэнгүй хаяг (дүүрэг, хороо, байр, орц) *"
                          className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-slate-900"
                        />
                      )}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-slate-200 p-4">
                    <h3 className="text-sm font-bold text-slate-900">Хүргэлтийн бүс</h3>
                    <div className="mt-3 space-y-2">
                      {DELIVERY_ZONES.map((zone) => {
                        const fee = calculateDeliveryFee(zone.id, subtotalMnt);
                        const selected = zoneId === zone.id;
                        return (
                          <button
                            key={zone.id}
                            type="button"
                            onClick={() => setZoneId(zone.id)}
                            className={`w-full cursor-pointer rounded-xl border p-3 text-left transition-colors ${
                              selected
                                ? 'border-slate-900 bg-slate-900/5'
                                : 'border-slate-200 hover:border-slate-400'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-slate-900">
                                {zone.name}
                              </span>
                              <span className="text-xs font-bold text-rose-600">
                                {fee === 0 ? 'Үнэгүй' : formatMNT(fee)}
                              </span>
                            </div>
                            <p className="mt-0.5 text-[11px] text-slate-500">
                              {zone.eta} · {zone.description}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <EBarimtSelector value={ebarimt} onChange={setEbarimt} />

                  {formError && (
                    <div className="rounded-xl bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                      {formError}
                    </div>
                  )}
                </div>
              )}

              {step === 'payment' && pendingInvoice && (
                <div className="space-y-4">
                  <QPayPanel
                    invoice={pendingInvoice}
                    isPaid={false}
                    onConfirmPayment={handleConfirmQPay}
                  />
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-600">
                    Төлбөр баталгаажмагц таны <strong>eBarimt</strong> цахим баримт болон хүргэлтийн захиалга автоматаар үүснэ.
                  </div>
                </div>
              )}

              {step === 'receipt' && lastOrder && (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-slate-900 p-4 text-white">
                    <div className="flex items-center gap-2 text-emerald-400">
                      <CheckCircle2 className="h-5 w-5" />
                      <span className="text-sm font-bold">Захиалга баталгаажлаа!</span>
                    </div>
                    <p className="mt-1 text-xs text-slate-300">
                      Захиалгын дугаар:{' '}
                      <strong className="font-mono text-white">
                        {lastOrder.orderNumber}
                      </strong>
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {lastOrder.customerName} · {lastOrder.phone}
                    </p>
                  </div>

                  <EBarimtReceiptCard receipt={lastOrder.receipt} />

                  <OrderStatusTracker
                    currentStatus={lastOrder.status}
                    onAdvanceStatus={advanceLastOrderStatus}
                  />
                </div>
              )}
            </div>

            {step === 'cart' && items.length > 0 && (
              <div className="border-t border-slate-200 p-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Нийт дүн</span>
                  <span className="text-lg font-extrabold text-slate-900">
                    {formatMNT(subtotalMnt)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="mt-3 w-full cursor-pointer rounded-xl bg-rose-600 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-rose-700"
                >
                  Захиалга үргэлжлүүлэх
                </button>
              </div>
            )}

            {step === 'checkout' && (
              <div className="border-t border-slate-200 p-5">
                <div className="space-y-1 text-xs text-slate-600">
                  <div className="flex justify-between">
                    <span>Барааны дүн</span>
                    <span>{formatMNT(subtotalMnt)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Хүргэлт</span>
                    <span>
                      {deliveryFeeMnt === 0 ? 'Үнэгүй' : formatMNT(deliveryFeeMnt)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2 text-sm font-extrabold text-slate-900">
                    <span>Төлөх дүн</span>
                    <span>{formatMNT(grandTotalMnt)}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleProceedToPayment}
                  className="mt-3 w-full cursor-pointer rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-rose-600"
                >
                  QPay нэхэмжлэх үүсгэх
                </button>
              </div>
            )}

            {step === 'receipt' && (
              <div className="border-t border-slate-200 p-5">
                <button
                  type="button"
                  onClick={() => {
                    setStep('cart');
                    closeCart();
                  }}
                  className="w-full cursor-pointer rounded-xl bg-slate-900 px-4 py-3 text-sm font-bold text-white hover:bg-slate-800"
                >
                  Дэлгүүр рүү буцах
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
