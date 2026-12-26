import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import {
  DEFAULT_SCENARIO_ID,
  ORDER_SCENARIOS,
  PAYMENT_STATUS_META,
} from '../data/scenarios';
import type { PaymentStatus, ProcessingStatus } from '../types/order';

interface DemoStateSwitcherProps {
  activeScenarioId: ProcessingStatus;
  paymentStatus: PaymentStatus;
  onSelectScenario: (id: ProcessingStatus) => void;
  onSelectPaymentStatus: (status: PaymentStatus) => void;
  onReset: () => void;
}

const DEMO_PAYMENT_OPTIONS: PaymentStatus[] = [
  'unpaid',
  'awaiting_confirmation',
  'paid',
];

export function DemoStateSwitcher({
  activeScenarioId,
  paymentStatus,
  onSelectScenario,
  onSelectPaymentStatus,
  onReset,
}: DemoStateSwitcherProps) {
  const isDefault =
    activeScenarioId === DEFAULT_SCENARIO_ID && paymentStatus === 'unpaid';
  const canTogglePayment =
    activeScenarioId === 'partial_offer' || activeScenarioId === 'offer_ready';

  return (
    <div className="border-b border-slate-200 bg-slate-900 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-800 px-2 py-1 text-xs font-medium text-slate-300 ring-1 ring-inset ring-slate-700">
              <SlidersHorizontal className="h-3.5 w-3.5 text-blue-400" />
              Демо-режим
            </span>
            <span className="text-xs text-slate-400">
              Переключайте этапы, чтобы оценить интерфейс:
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {ORDER_SCENARIOS.map((scenario) => {
              const isActive = scenario.id === activeScenarioId;
              return (
                <button
                  key={scenario.id}
                  type="button"
                  onClick={() => onSelectScenario(scenario.id)}
                  className={`cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-xs'
                      : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white'
                  }`}
                >
                  {scenario.shortLabel}
                </button>
              );
            })}

            {!isDefault && (
              <button
                type="button"
                onClick={onReset}
                className="ml-1 inline-flex cursor-pointer items-center gap-1 rounded-md border border-slate-700 px-2 py-1 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                title="Вернуться к исходным данным из order.json"
              >
                <RotateCcw className="h-3 w-3" />
                Сбросить
              </button>
            )}
          </div>
        </div>

        {canTogglePayment && (
          <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-slate-800 pt-2 text-xs">
            <span className="text-slate-400">
              Независимый статус оплаты для этого этапа:
            </span>
            <div className="flex flex-wrap items-center gap-1.5">
              {DEMO_PAYMENT_OPTIONS.map((status) => {
                const active = paymentStatus === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => onSelectPaymentStatus(status)}
                    className={`cursor-pointer rounded px-2 py-0.5 text-xs font-medium transition-colors ${
                      active
                        ? 'bg-slate-100 text-slate-900'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {PAYMENT_STATUS_META[status].label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
