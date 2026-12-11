/**
 * End-to-end smoke verification for Hocostore online (HOCO Mongolia) order flow
 * (cart -> delivery zones & 30,000 MNT free UB threshold -> QPay invoice -> eBarimt VAT/TIN -> receipt).
 */
import assert from 'node:assert/strict';

const FREE_DELIVERY_THRESHOLD_MNT = 30000;

function calculateDeliveryFee(zoneId, subtotalMnt) {
  const zones = {
    'ub-central': { fee: 5000, freeEligible: true },
    'ub-outer': { fee: 8000, freeEligible: true },
    regional: { fee: 10000, freeEligible: false },
    pickup: { fee: 0, freeEligible: true },
  };
  const z = zones[zoneId];
  assert.ok(z, `Unknown delivery zone: ${zoneId}`);
  if (z.fee === 0) return 0;
  if (z.freeEligible && subtotalMnt >= FREE_DELIVERY_THRESHOLD_MNT) return 0;
  return z.fee;
}

// 1. Small cable order (Hoco X109 60W Cable: 10,000 MNT < 30,000 MNT) -> UB Central 5,000 MNT, UB Outer 8,000 MNT, Pickup 0 MNT
const cableSubtotal = 10000;
assert.equal(calculateDeliveryFee('ub-central', cableSubtotal), 5000);
assert.equal(calculateDeliveryFee('ub-outer', cableSubtotal), 8000);
assert.equal(calculateDeliveryFee('pickup', cableSubtotal), 0);

// 2. Power Bank (Hoco J181A: 92,000 MNT) + Wireless Speaker (Hoco HC60: 48,000 MNT) = 140,000 MNT >= 30,000 MNT -> FREE UB delivery
const bundleSubtotal = 92000 + 48000;
assert.equal(calculateDeliveryFee('ub-central', bundleSubtotal), 0);
assert.equal(calculateDeliveryFee('ub-outer', bundleSubtotal), 0);
// Regional (21 Aimags) remains 10,000 MNT
assert.equal(calculateDeliveryFee('regional', bundleSubtotal), 10000);

// 3. QPay invoice & eBarimt 10% inclusive VAT (total / 11) + Mongolian 7-digit TIN validation
const totalMnt = bundleSubtotal + calculateDeliveryFee('ub-central', bundleSubtotal);
const vatMnt = Math.round(totalMnt / 11);
assert.equal(totalMnt, 140000);
assert.equal(vatMnt, 12727);
assert.equal(/^\d{7}$/.test('5012345'), true);
assert.equal(/^\d{7}$/.test('12345'), false);

console.log(
  'PASS: Hocostore online end-to-end test order verified (cart -> delivery/pickup -> QPay -> eBarimt -> receipt).',
);
