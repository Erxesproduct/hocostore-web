# Hocostore online (HOCO Mongolia)

Modern Next.js 15 e-commerce storefront for **Hocostore online** (`hocostore.mn`) — HOCO brand wholesale & retail mobile accessories and tech gadgets in Mongolia, integrated with **erxes 3.0**, **QPay**, and **eBarimt**.

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run lint
npm run typecheck
npm run build
npm run test:order
```

## Environment Variables

Copy `.env.example` to `.env.local` and configure your erxes 3.0 credentials:

- `NEXT_PUBLIC_ERXES_API_URL`
- `NEXT_PUBLIC_ERXES_POS_TOKEN`
- `NEXT_PUBLIC_ERXES_QPAY_PAYMENT_ID`
- `NEXT_PUBLIC_ERXES_EBARIMT_ENABLED`
