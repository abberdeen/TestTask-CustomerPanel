import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Info,
} from 'lucide-react';
import type { OrderInvoice, OrderScenario, PaymentStatus } from '../types/order';
import {
  formatRubFromKopecks,
  pluralizeRu,
  resolvePublicUrl,
} from '../utils/format';

interface InvoiceSummaryCardProps {
  invoice: OrderInvoice;
  scenario: OrderScenario;
  paymentStatus: PaymentStatus;
  matchedCount: number;
  pendingCount: number;
  totalCount: number;
  matchedTotalKopecks: number;
}

export function InvoiceSummaryCard({
  invoice,
  scenario,
  paymentStatus,
  matchedCount,
  pendingCount,
  totalCount,
  matchedTotalKopecks,
}: InvoiceSummaryCardProps) {
  const progressPercent = Math.round((matchedCount / totalCount) * 100);
  const invoiceHref = resolvePublicUrl(invoice.url);
  const isPreliminary = pendingCount > 0 && matchedCount > 0;
  const hasAnyMatched = matchedCount > 0;
  const isSimulatedTenItems =
    scenario.id !== 'partial_offer' && pendingCount === 0;

  const totalLabel = !hasAnyMatched
    ? 'Итоговая сумма'
    : isPreliminary
      ? `Предварительный итог (${matchedCount} из ${totalCount} поз.)`
      : `Итого по счёту (${totalCount} из ${totalCount} поз.)`;

  const invoiceTitle =
    scenario.invoiceKind === 'preliminary'
      ? `Предварительный счёт ${invoice.number}`
      : scenario.invoiceKind === 'final'
        ? `Счёт на оплату ${invoice.number}`
        : scenario.invoiceKind === 'paid'
          ? `Оплаченный счёт ${invoice.number}`
          : 'Счёт ещё не сформирован';

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      {/* Header + total */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-slate-500">{totalLabel}</p>
          {hasAnyMatched ? (
            <p className="mt-1 text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
              {formatRubFromKopecks(matchedTotalKopecks)}
            </p>
          ) : (
            <p className="mt-1 text-2xl font-semibold text-slate-400">
              Рассчитывается
            </p>
          )}
        </div>

        {paymentStatus === 'paid' && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Оплачено
          </span>
        )}
      </div>

      {hasAnyMatched && (
        <p className="mt-1.5 text-xs text-slate-500">
          Отдельное начисление НДС не предусмотрено (учебный расчёт).
        </p>
      )}

      {/* Progress bar */}
      <div className="mt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-slate-700">Прогресс подбора</span>
          <span className="font-semibold text-slate-900 tabular-nums">
            {matchedCount} из {totalCount} ({progressPercent}%)
          </span>
        </div>
        <div
          className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              pendingCount === 0
                ? 'bg-emerald-500'
                : matchedCount === 0
                  ? 'bg-slate-300'
                  : 'bg-blue-600'
            }`}
            style={{ width: `${Math.max(progressPercent, 4)}%` }}
          />
        </div>
      </div>

      {/* Warning/explanation about preliminary total */}
      {isPreliminary && (
        <div className="mt-4 rounded-xl border border-amber-200/80 bg-amber-50/80 p-3.5 text-xs leading-relaxed text-amber-950">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <div>
              <p className="font-semibold text-amber-950">
                Итоговая сумма ещё может измениться
              </p>
              <p className="mt-1 text-amber-900/90">
                В текущую сумму не{' '}
                {pendingCount === 1 ? 'включена' : 'включены'}{' '}
                <span className="font-medium">
                  {pendingCount}{' '}
                  {pluralizeRu(pendingCount, 'позиция', 'позиции', 'позиций')}
                </span>
                , по {pendingCount === 1 ? 'которой' : 'которым'} продолжается
                подбор поставщика. После подбора стоимость добавится к итогу и
                будет сформирован обновлённый счёт.
              </p>
            </div>
          </div>
        </div>
      )}

      {!hasAnyMatched && (
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
          <div className="flex items-start gap-2.5">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
            <p>
              Позиции ещё не оценены менеджером. Как только появятся первые
              предложения поставщиков, здесь отобразится предварительный итог и
              счёт.
            </p>
          </div>
        </div>
      )}

      {/* Invoice block */}
      <div className="mt-5 border-t border-slate-100 pt-5">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
            <FileText className="h-4.5 w-4.5" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">
              {invoiceTitle}
            </p>
            <p className="text-xs text-slate-500">
              {scenario.invoiceAvailable
                ? `PDF-документ · ${invoice.filename}`
                : 'Будет доступен после подбора позиций'}
            </p>
          </div>
        </div>

        {scenario.invoiceAvailable ? (
          <div className="mt-4 flex flex-col gap-2">
            <a
              href={invoiceHref}
              download={invoice.filename}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              <Download className="h-4 w-4" />
              Скачать счёт (PDF)
            </a>
            <a
              href={invoiceHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-900"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Открыть PDF в новой вкладке
            </a>
          </div>
        ) : (
          <button
            type="button"
            disabled
            className="mt-4 inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-400"
          >
            <Download className="h-4 w-4" />
            Счёт пока недоступен
          </button>
        )}

        {isSimulatedTenItems && (
          <p className="mt-3 rounded-lg bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-500">
            В прототипе используется приложенный учебный файл{' '}
            <code className="font-mono text-slate-700">invoice-demo.pdf</code>{' '}
            (содержит 9 исходных позиций на 131 786 ₽).
          </p>
        )}

        <p className="mt-3 text-[11px] leading-relaxed text-slate-400">
          {invoice.note}
        </p>
      </div>
    </section>
  );
}
