import {
  ArrowRight,
  CheckCircle2,
  Clock,
  CreditCard,
  HelpCircle,
  Info,
  PackageCheck,
} from 'lucide-react';
import { PAYMENT_STATUS_META } from '../data/scenarios';
import type { OrderScenario, PaymentStatus } from '../types/order';
import { StatusStepper } from './StatusStepper';

interface OrderStatusBannerProps {
  scenario: OrderScenario;
  paymentStatus: PaymentStatus;
  matchedCount: number;
  totalCount: number;
  onOpenStatusGuide: () => void;
}

function getPaymentBadgeClasses(tone: 'neutral' | 'amber' | 'blue' | 'emerald') {
  switch (tone) {
    case 'emerald':
      return 'bg-emerald-50 text-emerald-800 ring-emerald-200';
    case 'amber':
      return 'bg-amber-50 text-amber-800 ring-amber-200';
    case 'blue':
      return 'bg-blue-50 text-blue-800 ring-blue-200';
    default:
      return 'bg-slate-100 text-slate-700 ring-slate-200';
  }
}

function getActionBadgeClasses(urgency: OrderScenario['actionUrgency']) {
  switch (urgency) {
    case 'required':
      return 'bg-blue-600 text-white';
    case 'optional':
      return 'bg-amber-100 text-amber-900';
    default:
      return 'bg-slate-100 text-slate-700';
  }
}

export function OrderStatusBanner({
  scenario,
  paymentStatus,
  matchedCount,
  totalCount,
  onOpenStatusGuide,
}: OrderStatusBannerProps) {
  const paymentMeta = PAYMENT_STATUS_META[paymentStatus];

  // Dynamically adapt headline/action if user toggled payment status in demo mode
  const isPaidEarly =
    (scenario.id === 'partial_offer' || scenario.id === 'offer_ready') &&
    paymentStatus === 'paid';
  const isAwaitingPayment =
    (scenario.id === 'partial_offer' || scenario.id === 'offer_ready') &&
    paymentStatus === 'awaiting_confirmation';

  const effectiveActionBadge = isPaidEarly
    ? 'Оплата получена'
    : isAwaitingPayment
      ? 'Проверяем поступление'
      : scenario.actionBadge;

  const effectiveActionUrgency =
    isPaidEarly || isAwaitingPayment ? 'none' : scenario.actionUrgency;

  const effectiveNextStep = isPaidEarly
    ? scenario.id === 'partial_offer'
      ? 'Оплата по 9 подобранным позициям подтверждена. Они могут быть запущены в комплектацию; по 10-й позиции менеджер завершит подбор отдельно.'
      : 'Оплата подтверждена. В ближайшее время статус заявки перейдёт в «Отгрузка и доставка».'
    : isAwaitingPayment
      ? 'Мы получили отметку об оплате и ожидаем зачисления средств по банку. Обычно это занимает от нескольких часов до 1 рабочего дня.'
      : scenario.nextStepText;

  const ProcessingIcon =
    scenario.processingStatus === 'completed'
      ? CheckCircle2
      : scenario.processingStatus === 'fulfillment'
        ? PackageCheck
        : Clock;

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      {/* Top status bar: two clearly separated axes */}
      <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Axis 1: Order Processing Status */}
          <div className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-xs shadow-2xs ring-1 ring-slate-200">
            <ProcessingIcon className="h-3.5 w-3.5 text-blue-600" />
            <span className="text-slate-500">Обработка:</span>
            <span className="font-semibold text-slate-900">
              {scenario.badgeLabel}
            </span>
          </div>

          {/* Axis 2: Payment Status (strictly separated) */}
          <div
            className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs ring-1 ring-inset ${getPaymentBadgeClasses(
              paymentMeta.tone
            )}`}
            title={paymentMeta.description}
          >
            <CreditCard className="h-3.5 w-3.5 opacity-80" />
            <span className="opacity-80">Оплата:</span>
            <span className="font-semibold">{paymentMeta.label}</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${getActionBadgeClasses(
              effectiveActionUrgency
            )}`}
          >
            {effectiveActionBadge}
          </span>
          <button
            type="button"
            onClick={onOpenStatusGuide}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-slate-900"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">О статусах</span>
          </button>
        </div>
      </div>

      {/* Main explanation */}
      <div className="px-5 py-5 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
              <span>{scenario.updatedAtLabel}</span>
              <span>·</span>
              <span>
                Подобрано {matchedCount} из {totalCount} позиций
              </span>
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-slate-900 sm:text-xl">
              {scenario.headline}
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              {scenario.summaryText}
            </p>
          </div>
        </div>

        {/* Next step box */}
        <div className="mt-4 flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50/60 px-4 py-3 text-sm text-slate-700">
          <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700">
            {effectiveActionUrgency === 'required' ? (
              <ArrowRight className="h-3.5 w-3.5" />
            ) : (
              <Info className="h-3.5 w-3.5" />
            )}
          </div>
          <div>
            <span className="font-semibold text-slate-900">
              Что делать дальше:{' '}
            </span>
            <span>{effectiveNextStep}</span>
          </div>
        </div>

        {/* Stepper */}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <StatusStepper currentStatus={scenario.processingStatus} />
        </div>
      </div>
    </section>
  );
}
