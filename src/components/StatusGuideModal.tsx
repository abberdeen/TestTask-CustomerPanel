import { CreditCard, Layers, X } from 'lucide-react';
import { PAYMENT_STATUS_META, PROCESSING_STAGES } from '../data/scenarios';
import type { PaymentStatus } from '../types/order';

interface StatusGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PAYMENT_KEYS: PaymentStatus[] = [
  'not_issued',
  'unpaid',
  'awaiting_confirmation',
  'paid',
];

export function StatusGuideModal({ isOpen, onClose }: StatusGuideModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="status-guide-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="status-guide-title"
              className="text-lg font-semibold text-slate-900"
            >
              Как устроены статусы заявки
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Мы разделяем этап обработки заявки (подбор и отгрузка товаров) и
              статус оплаты, чтобы вы всегда видели реальную картину.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
            aria-label="Закрыть окно"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 space-y-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-500 uppercase">
              <Layers className="h-3.5 w-3.5 text-blue-600" />
              1. Этапы обработки заявки
            </div>
            <ol className="mt-2.5 space-y-2">
              {PROCESSING_STAGES.map((stage, idx) => (
                <li
                  key={stage.id}
                  className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700">
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{stage.title}</p>
                    <p className="mt-0.5 text-slate-600">{stage.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-slate-500 uppercase">
              <CreditCard className="h-3.5 w-3.5 text-emerald-600" />
              2. Статусы оплаты (отдельно от обработки)
            </div>
            <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
              {PAYMENT_KEYS.map((key) => {
                const meta = PAYMENT_STATUS_META[key];
                return (
                  <div
                    key={key}
                    className="rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-xs"
                  >
                    <p className="font-semibold text-slate-900">{meta.label}</p>
                    <p className="mt-0.5 text-slate-600">{meta.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
          >
            Понятно
          </button>
        </div>
      </div>
    </div>
  );
}
