export type DeliveryZoneId = 'ub-central' | 'ub-outer' | 'regional' | 'pickup';

export interface DeliveryZone {
  id: DeliveryZoneId;
  name: string;
  eta: string;
  feeMnt: number;
  freeEligible: boolean;
  description: string;
}

export const FREE_DELIVERY_THRESHOLD_MNT = 30000;

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'ub-central',
    name: 'Улаанбаатар (Үндсэн бүс)',
    eta: 'Өнөөдөр / 24 цагийн дотор',
    feeMnt: 5000,
    freeEligible: true,
    description: 'БЗД, СБД, ЧД, БГД, ХУД, СХД төвийн хороод. 30,000₮-с дээш үнэгүй.',
  },
  {
    id: 'ub-outer',
    name: 'Улаанбаатар (Захын бүс)',
    eta: '24–48 цагийн дотор',
    feeMnt: 8000,
    freeEligible: true,
    description: 'Налайх, Багануур, Нисэх, Яармагийн захын хороод. 30,000₮-с дээш үнэгүй.',
  },
  {
    id: 'regional',
    name: 'Орон нутаг (21 аймаг)',
    eta: '2–4 ажлын өдөр',
    feeMnt: 10000,
    freeEligible: false,
    description: 'Орон нутгийн шуудан болон унаанд хүргэж өгнө.',
  },
  {
    id: 'pickup',
    name: 'Бөөний агуулах / Өөрөө авах',
    eta: 'Баталгаажсанаас 1 цагийн дотор',
    feeMnt: 0,
    freeEligible: true,
    description: 'Утас 9925-2797 дугаараар цаг тохирон авах (хүргэлтийн төлбөргүй).',
  },
];

export type OrderStatusId =
  | 'created'
  | 'paid'
  | 'packing'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderStatusStep {
  id: OrderStatusId;
  label: string;
  description: string;
}

export const ORDER_STATUS_STEPS: OrderStatusStep[] = [
  {
    id: 'created',
    label: 'Бүртгэгдсэн',
    description: 'Захиалга системд амжилттай үүслээ',
  },
  {
    id: 'paid',
    label: 'Төлбөр төлөгдсөн',
    description: 'QPay болон eBarimt баталгаажлаа',
  },
  {
    id: 'packing',
    label: 'Бэлтгэж байна',
    description: 'HOCO агуулахаас шалгаж савлаж байна',
  },
  {
    id: 'out_for_delivery',
    label: 'Хүргэлтэнд гарсан',
    description: 'Хүргэлтийн ажилтан хаягаар хүргэж байна',
  },
  {
    id: 'delivered',
    label: 'Хүлээлгэн өгсөн',
    description: 'Захиалга амжилттай хүргэгдлээ',
  },
];

export function calculateDeliveryFee(
  zoneId: DeliveryZoneId,
  subtotalMnt: number,
): number {
  const zone = DELIVERY_ZONES.find((z) => z.id === zoneId);
  if (!zone) return 5000;
  if (zone.feeMnt === 0) return 0;
  if (zone.freeEligible && subtotalMnt >= FREE_DELIVERY_THRESHOLD_MNT) return 0;
  return zone.feeMnt;
}
