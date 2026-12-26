import {
  CheckCircle2,
  Clock,
  CornerDownRight,
  Search,
  Truck,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { OrderItem } from '../types/order';
import { formatRubFromKopecks, pluralizeRu } from '../utils/format';

interface OrderItemsSectionProps {
  items: OrderItem[];
  matchedCount: number;
  pendingCount: number;
  matchedTotalKopecks: number;
}

type FilterMode = 'all' | 'matched' | 'pending';

function ShippingEtaBadge({ eta }: { eta: string | null }) {
  if (!eta) {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-amber-800/80">
        <Clock className="h-3.5 w-3.5 shrink-0 text-amber-600" />
        Срок уточняется
      </span>
    );
  }

  const isLongerLeadTime = eta.includes('5-7');
  const isDelivered = eta.toLowerCase().includes('доставлено');

  return (
    <span
      className={`inline-flex items-start gap-1.5 rounded-lg px-2 py-1 text-xs leading-snug ${
        isDelivered
          ? 'bg-emerald-50 text-emerald-800'
          : isLongerLeadTime
            ? 'bg-slate-100 text-slate-700'
            : 'bg-blue-50/70 text-blue-900'
      }`}
    >
      <Truck
        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
          isDelivered
            ? 'text-emerald-600'
            : isLongerLeadTime
              ? 'text-slate-500'
              : 'text-blue-600'
        }`}
      />
      <span>{eta}</span>
    </span>
  );
}

export function OrderItemsSection({
  items,
  matchedCount,
  pendingCount,
  matchedTotalKopecks,
}: OrderItemsSectionProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [query, setQuery] = useState('');

  const filteredItems = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return items.filter((item) => {
      if (filter === 'matched' && item.status !== 'matched') return false;
      if (filter === 'pending' && item.status !== 'pending') return false;
      if (!normalizedQuery) return true;

      return (
        item.clientName.toLowerCase().includes(normalizedQuery) ||
        (item.supplierName?.toLowerCase().includes(normalizedQuery) ?? false) ||
        (item.supplierSku?.toLowerCase().includes(normalizedQuery) ?? false) ||
        String(item.id) === normalizedQuery
      );
    });
  }, [items, filter, query]);

  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
      {/* Section Header + Controls */}
      <div className="border-b border-slate-200 px-5 py-4 sm:px-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold text-slate-900 sm:text-lg">
              Товарные позиции заявки
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Для каждой строки указана ваша исходная позиция и подобранный
              товар поставщика
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск по названию или SKU…"
              aria-label="Поиск по товарным позициям"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-8 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-slate-400 hover:text-slate-600"
                aria-label="Очистить поиск"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Filter pills */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              filter === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Все позиции
            <span className="ml-1.5 opacity-75">{items.length}</span>
          </button>

          <button
            type="button"
            onClick={() => setFilter('matched')}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
              filter === 'matched'
                ? 'bg-emerald-700 text-white'
                : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
            }`}
          >
            Подобрано
            <span className="ml-1.5 opacity-80">{matchedCount}</span>
          </button>

          {pendingCount > 0 && (
            <button
              type="button"
              onClick={() => setFilter('pending')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                filter === 'pending'
                  ? 'bg-amber-600 text-white'
                  : 'bg-amber-50 text-amber-900 ring-1 ring-inset ring-amber-200 hover:bg-amber-100'
              }`}
            >
              Ожидает подбора
              <span className="ml-1.5 font-semibold">{pendingCount}</span>
            </button>
          )}
        </div>
      </div>

      {/* Empty search state */}
      {filteredItems.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <p className="text-sm font-medium text-slate-700">
            По вашему запросу позиции не найдены
          </p>
          <button
            type="button"
            onClick={() => {
              setFilter('all');
              setQuery('');
            }}
            className="mt-2 cursor-pointer text-xs font-medium text-blue-600 hover:underline"
          >
            Показать все позиции
          </button>
        </div>
      ) : (
        <>
          {/* DESKTOP TABLE (lg+) */}
          <div className="hidden overflow-x-auto lg:block">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                  <th className="w-12 py-3 pr-2 pl-6">№</th>
                  <th className="py-3 pr-4">
                    Ваша заявка → Предложение поставщика
                  </th>
                  <th className="w-24 py-3 pr-4 text-right">Кол-во</th>
                  <th className="w-28 py-3 pr-4 text-right">Цена</th>
                  <th className="w-32 py-3 pr-4 text-right">Сумма</th>
                  <th className="w-48 py-3 pr-6">Срок отгрузки</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredItems.map((item) => {
                  const isPending = item.status === 'pending';

                  return (
                    <tr
                      key={item.id}
                      className={`align-top transition-colors ${
                        isPending
                          ? 'bg-amber-50/60 hover:bg-amber-50'
                          : 'hover:bg-slate-50/70'
                      }`}
                    >
                      {/* Row number */}
                      <td
                        className={`py-4 pr-2 pl-6 text-xs font-semibold tabular-nums ${
                          isPending
                            ? 'border-l-4 border-l-amber-400 pl-5 text-amber-800'
                            : 'text-slate-400'
                        }`}
                      >
                        {item.id}
                      </td>

                      {/* Client request -> Supplier match */}
                      <td className="py-4 pr-4">
                        <div className="space-y-1.5">
                          {/* Original client item */}
                          <div>
                            <span className="mr-1.5 inline-block rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-slate-500 uppercase">
                              Заявка
                            </span>
                            <span className="font-medium leading-snug text-slate-900">
                              {item.clientName}
                            </span>
                          </div>

                          {/* Matched supplier item OR Pending indicator */}
                          {isPending ? (
                            <div className="flex items-start gap-1.5 pl-1 text-xs">
                              <CornerDownRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
                                  <Clock className="h-3 w-3" />
                                  Ожидает подбора поставщика
                                </span>
                                <span className="text-amber-900/75">
                                  Менеджер уточняет наличие и цену
                                </span>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-start gap-1.5 pl-1 text-xs">
                              <CornerDownRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                              <div className="min-w-0 leading-snug text-slate-600">
                                <span className="font-medium text-slate-700">
                                  {item.supplierName}
                                </span>
                                {item.supplierSku && (
                                  <span className="ml-2 inline-block rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-500">
                                    {item.supplierSku}
                                  </span>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </td>

                      {/* Quantity */}
                      <td className="py-4 pr-4 text-right whitespace-nowrap text-slate-700 tabular-nums">
                        <span className="font-medium">{item.quantity}</span>{' '}
                        <span className="text-xs text-slate-500">
                          {item.unit}
                        </span>
                      </td>

                      {/* Unit Price */}
                      <td className="py-4 pr-4 text-right whitespace-nowrap tabular-nums">
                        {item.unitPriceKopecks !== null ? (
                          <span className="text-slate-700">
                            {formatRubFromKopecks(item.unitPriceKopecks)}
                          </span>
                        ) : (
                          <span className="text-xs text-amber-800/80">
                            Уточняется
                          </span>
                        )}
                      </td>

                      {/* Line Total */}
                      <td className="py-4 pr-4 text-right whitespace-nowrap tabular-nums">
                        {item.lineTotalKopecks !== null ? (
                          <span className="font-semibold text-slate-900">
                            {formatRubFromKopecks(item.lineTotalKopecks)}
                          </span>
                        ) : (
                          <span className="inline-flex rounded-md bg-amber-100/80 px-2 py-0.5 text-[11px] font-medium text-amber-900">
                            Не в итоге
                          </span>
                        )}
                      </td>

                      {/* Shipping ETA */}
                      <td className="py-4 pr-6">
                        <ShippingEtaBadge eta={item.shippingEta} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* MOBILE & TABLET CARDS (< lg) */}
          <div className="divide-y divide-slate-100 lg:hidden">
            {filteredItems.map((item) => {
              const isPending = item.status === 'pending';

              return (
                <article
                  key={item.id}
                  className={`p-4 sm:p-5 ${
                    isPending
                      ? 'border-l-4 border-l-amber-400 bg-amber-50/50'
                      : 'bg-white'
                  }`}
                >
                  {/* Card top row: # + status + SKU */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-400 tabular-nums">
                        Позиция #{item.id}
                      </span>
                      {isPending ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-900">
                          <Clock className="h-3 w-3" />
                          Ожидает подбора
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800">
                          <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                          Подобрано
                        </span>
                      )}
                    </div>

                    {item.supplierSku && (
                      <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] text-slate-500">
                        {item.supplierSku}
                      </span>
                    )}
                  </div>

                  {/* Client item -> Supplier item */}
                  <div className="mt-2.5 space-y-2">
                    <div>
                      <p className="text-[11px] font-medium tracking-wide text-slate-400 uppercase">
                        Ваша заявка
                      </p>
                      <p className="mt-0.5 text-sm font-semibold leading-snug text-slate-900">
                        {item.clientName}
                      </p>
                    </div>

                    {isPending ? (
                      <div className="rounded-xl border border-amber-200/80 bg-amber-100/50 px-3 py-2 text-xs text-amber-950">
                        Менеджер подбирает предложение поставщика. Позиция не
                        включена в текущий итог и не является бесплатной.
                      </div>
                    ) : (
                      <div className="rounded-xl bg-slate-50 px-3 py-2">
                        <p className="text-[11px] font-medium tracking-wide text-slate-400 uppercase">
                          Предложение поставщика
                        </p>
                        <p className="mt-0.5 text-xs leading-snug font-medium text-slate-700">
                          {item.supplierName}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Metrics grid */}
                  <dl className="mt-3 grid grid-cols-3 gap-2 border-t border-slate-100 pt-3 text-xs">
                    <div>
                      <dt className="text-slate-400">Кол-во</dt>
                      <dd className="mt-0.5 font-semibold text-slate-900 tabular-nums">
                        {item.quantity} {item.unit}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-slate-400">Цена за ед.</dt>
                      <dd className="mt-0.5 font-medium text-slate-700 tabular-nums">
                        {item.unitPriceKopecks !== null ? (
                          formatRubFromKopecks(item.unitPriceKopecks)
                        ) : (
                          <span className="text-amber-800">Уточняется</span>
                        )}
                      </dd>
                    </div>
                    <div className="text-right">
                      <dt className="text-slate-400">Сумма</dt>
                      <dd className="mt-0.5 font-bold text-slate-900 tabular-nums">
                        {item.lineTotalKopecks !== null ? (
                          formatRubFromKopecks(item.lineTotalKopecks)
                        ) : (
                          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[11px] font-medium text-amber-900">
                            Не в итоге
                          </span>
                        )}
                      </dd>
                    </div>
                  </dl>

                  {/* Shipping ETA */}
                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                    <span className="text-[11px] text-slate-400">Отгрузка</span>
                    <ShippingEtaBadge eta={item.shippingEta} />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Table Footer Summary */}
          <div className="border-t border-slate-200 bg-slate-50/90 px-5 py-4 sm:px-6">
            <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-xs text-slate-600">
                {matchedCount > 0 ? (
                  <>
                    <span className="font-semibold text-slate-900">
                      Итого по {matchedCount}{' '}
                      {pluralizeRu(
                        matchedCount,
                        'подобранной позиции',
                        'подобранным позициям',
                        'подобранным позициям'
                      )}
                    </span>
                    {pendingCount > 0 && (
                      <span className="ml-1.5 text-amber-800">
                        (+ {pendingCount}{' '}
                        {pluralizeRu(
                          pendingCount,
                          'позиция ожидает подбора',
                          'позиции ожидают подбора',
                          'позиций ожидают подбора'
                        )}
                        )
                      </span>
                    )}
                  </>
                ) : (
                  <span>Все 10 позиций ожидают подбора поставщиков</span>
                )}
              </div>

              <div className="text-lg font-bold text-slate-900 tabular-nums">
                {matchedCount > 0
                  ? formatRubFromKopecks(matchedTotalKopecks)
                  : 'Сумма уточняется'}
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
