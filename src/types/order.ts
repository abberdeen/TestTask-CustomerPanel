export type ItemStatus = 'matched' | 'pending';

export type PaymentStatus =
  | 'not_issued'
  | 'unpaid'
  | 'awaiting_confirmation'
  | 'paid';

export type ProcessingStatus =
  | 'received'
  | 'partial_offer'
  | 'offer_ready'
  | 'fulfillment'
  | 'completed';

export type BuyerActionUrgency = 'none' | 'optional' | 'required';

export interface OrderPayer {
  name: string;
  inn: string;
  kpp: string;
  address: string;
  email: string;
  isFictional: boolean;
  note: string;
}

export interface OrderInvoice {
  number: string;
  filename: string;
  url: string;
  isTraining: boolean;
  note: string;
}

export interface OrderItem {
  id: number;
  clientName: string;
  supplierName: string | null;
  supplierSku: string | null;
  quantity: number;
  unit: string;
  unitPriceKopecks: number | null;
  lineTotalKopecks: number | null;
  shippingEta: string | null;
  status: ItemStatus;
}

export interface RawOrderData {
  number: string;
  paymentStatus: 'unpaid' | 'paid';
  processedCount: number;
  totalCount: number;
  currency: string;
  totalKopecks: number;
  payer: OrderPayer;
  invoice: OrderInvoice;
  items: OrderItem[];
  processingNote: string;
}

export interface OrderScenario {
  id: ProcessingStatus;
  shortLabel: string;
  badgeLabel: string;
  isDefaultDataset?: boolean;
  processingStatus: ProcessingStatus;
  paymentStatus: PaymentStatus;
  actionUrgency: BuyerActionUrgency;
  actionBadge: string;
  headline: string;
  summaryText: string;
  nextStepText: string;
  updatedAtLabel: string;
  invoiceAvailable: boolean;
  invoiceKind: 'none' | 'preliminary' | 'final' | 'paid';
  items: OrderItem[];
}
