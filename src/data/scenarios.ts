import rawOrderJson from './order.json';
import type {
  OrderItem,
  OrderScenario,
  PaymentStatus,
  ProcessingStatus,
  RawOrderData,
} from '../types/order';

export const BASE_ORDER: RawOrderData = rawOrderJson as RawOrderData;

export interface StageDefinition {
  id: ProcessingStatus;
  title: string;
  shortTitle: string;
  description: string;
}

export const PROCESSING_STAGES: StageDefinition[] = [
  {
    id: 'received',
    title: 'Заявка получена',
    shortTitle: 'Получена',
    description: 'Зарегистрирована в учётной системе и передана менеджеру',
  },
  {
    id: 'partial_offer',
    title: 'Подбор позиций',
    shortTitle: 'Подбор',
    description: 'Менеджер подбирает аналоги и наличие у поставщиков',
  },
  {
    id: 'offer_ready',
    title: 'Предложение готово',
    shortTitle: 'Готово к оплате',
    description: 'Все позиции оценены, итоговый счёт сформирован',
  },
  {
    id: 'fulfillment',
    title: 'Отгрузка и доставка',
    shortTitle: 'Отгрузка',
    description: 'Оплата поступила, товары комплектуются к отгрузке',
  },
  {
    id: 'completed',
    title: 'Заказ выполнен',
    shortTitle: 'Выполнен',
    description: 'Все товары переданы покупателю',
  },
];

export const PAYMENT_STATUS_META: Record<
  PaymentStatus,
  {
    label: string;
    description: string;
    tone: 'neutral' | 'amber' | 'blue' | 'emerald';
  }
> = {
  not_issued: {
    label: 'Счёт не выставлен',
    description: 'Счёт появится после подбора товаров поставщиков.',
    tone: 'neutral',
  },
  unpaid: {
    label: 'Не оплачено',
    description: 'Оплата по счёту ещё не поступила на расчётный счёт.',
    tone: 'amber',
  },
  awaiting_confirmation: {
    label: 'Ожидает подтверждения',
    description: 'Платёж отправлен покупателем, ожидаем зачисления банком.',
    tone: 'blue',
  },
  paid: {
    label: 'Оплачено',
    description: 'Оплата подтверждена бухгалтерией.',
    tone: 'emerald',
  },
};

const ALL_PENDING_ITEMS: OrderItem[] = BASE_ORDER.items.map((item) => ({
  ...item,
  supplierName: null,
  supplierSku: null,
  unitPriceKopecks: null,
  lineTotalKopecks: null,
  shippingEta: null,
  status: 'pending',
}));

const ALL_MATCHED_ITEMS: OrderItem[] = BASE_ORDER.items.map((item) =>
  item.id === 10
    ? {
        ...item,
        supplierName: 'Тройник ПВХ для наружной канализации DN160/110, 45°',
        supplierSku: 'DEMO-010',
        unitPriceKopecks: 145000,
        lineTotalKopecks: 580000,
        shippingEta: '5-7 рабочих дней после оплаты',
        status: 'matched',
      }
    : item
);

const FULFILLMENT_ITEMS: OrderItem[] = ALL_MATCHED_ITEMS.map((item) => ({
  ...item,
  shippingEta:
    item.shippingEta?.includes('5-7')
      ? 'Комплектация, отгрузка через 5-7 р. д.'
      : 'Готовится к отгрузке (2-3 р. д.)',
}));

const COMPLETED_ITEMS: OrderItem[] = ALL_MATCHED_ITEMS.map((item) => ({
  ...item,
  shippingEta: 'Отгружено и доставлено',
}));

export const ORDER_SCENARIOS: OrderScenario[] = [
  {
    id: 'received',
    shortLabel: '1. Заявка получена',
    badgeLabel: 'Заявка получена',
    processingStatus: 'received',
    paymentStatus: 'not_issued',
    actionUrgency: 'none',
    actionBadge: 'Действий не требуется',
    headline: 'Заявка зарегистрирована и передана менеджеру',
    summaryText:
      'Мы получили список из 10 позиций. Менеджер проверяет наличие у поставщиков и подбирает подходящие товары.',
    nextStepText:
      'По мере подбора в таблице появятся предложения поставщиков, цены и сроки отгрузки. Счёт станет доступен после оценки позиций.',
    updatedAtLabel: 'Этап 1 из 5',
    invoiceAvailable: false,
    invoiceKind: 'none',
    items: ALL_PENDING_ITEMS,
  },
  {
    id: 'partial_offer',
    shortLabel: '2. Подобрано 9 из 10 (учебные данные)',
    badgeLabel: 'Подбор позиций · 9 из 10',
    isDefaultDataset: true,
    processingStatus: 'partial_offer',
    paymentStatus: 'unpaid',
    actionUrgency: 'optional',
    actionBadge: 'Можно проверить счёт',
    headline: 'Подобраны 9 из 10 позиций, 1 позиция ещё в подборе',
    summaryText:
      'По девяти позициям готовы предложения поставщиков и сформирован предварительный счёт на 131 786 ₽. Позиция №10 («Тройник DN160/110 45°», 4 шт.) пока уточняется — она не включена в текущую сумму.',
    nextStepText:
      'Проверьте подобранные товары и сроки отгрузки. Вы можете скачать предварительный счёт уже сейчас или дождаться добавления 10-й позиции, после чего итог обновится.',
    updatedAtLabel: 'Этап 2 из 5 · Данные из order.json',
    invoiceAvailable: true,
    invoiceKind: 'preliminary',
    items: BASE_ORDER.items,
  },
  {
    id: 'offer_ready',
    shortLabel: '3. Все позиции подобраны',
    badgeLabel: 'Предложение готово',
    processingStatus: 'offer_ready',
    paymentStatus: 'unpaid',
    actionUrgency: 'required',
    actionBadge: 'Требуется оплата',
    headline: 'Все 10 позиций подобраны — счёт готов к оплате',
    summaryText:
      'Подбор полностью завершён: в предложение добавлена последняя позиция №10. Итоговая сумма зафиксирована, счёт можно передать в бухгалтерию на оплату.',
    nextStepText:
      'Скачайте PDF-счёт и оплатите заказ по реквизитам. После поступления оплаты мы сразу запустим комплектацию и отгрузку.',
    updatedAtLabel: 'Этап 3 из 5 · Демо-сценарий',
    invoiceAvailable: true,
    invoiceKind: 'final',
    items: ALL_MATCHED_ITEMS,
  },
  {
    id: 'fulfillment',
    shortLabel: '4. Оплачено и в отгрузке',
    badgeLabel: 'Отгрузка и доставка',
    processingStatus: 'fulfillment',
    paymentStatus: 'paid',
    actionUrgency: 'none',
    actionBadge: 'Действий не требуется',
    headline: 'Оплата подтверждена, заказ передан в комплектацию',
    summaryText:
      'Средства поступили. Поставщики собирают позиции согласно указанным срокам отгрузки (часть позиций — 2–3 рабочих дня, часть — 5–7 рабочих дней).',
    nextStepText:
      'Менеджер сообщит дату доставки и передаст отгрузочные документы, как только заказ будет готов к выдаче.',
    updatedAtLabel: 'Этап 4 из 5 · Демо-сценарий',
    invoiceAvailable: true,
    invoiceKind: 'paid',
    items: FULFILLMENT_ITEMS,
  },
  {
    id: 'completed',
    shortLabel: '5. Заказ выполнен',
    badgeLabel: 'Заказ выполнен',
    processingStatus: 'completed',
    paymentStatus: 'paid',
    actionUrgency: 'none',
    actionBadge: 'Завершено',
    headline: 'Все позиции доставлены и переданы покупателю',
    summaryText:
      'Обработка и отгрузка по заявке №853933 полностью завершены. Счёт и состав заказа сохранены в истории кабинета.',
    nextStepText:
      'При необходимости вы можете повторно скачать копию счёта для бухгалтерии.',
    updatedAtLabel: 'Этап 5 из 5 · Демо-сценарий',
    invoiceAvailable: true,
    invoiceKind: 'paid',
    items: COMPLETED_ITEMS,
  },
];

export const DEFAULT_SCENARIO_ID: ProcessingStatus = 'partial_offer';

export function getScenarioById(id: ProcessingStatus): OrderScenario {
  return (
    ORDER_SCENARIOS.find((scenario) => scenario.id === id) ?? ORDER_SCENARIOS[1]
  );
}
