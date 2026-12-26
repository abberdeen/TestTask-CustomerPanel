import { Check } from 'lucide-react';
import { PROCESSING_STAGES } from '../data/scenarios';
import type { ProcessingStatus } from '../types/order';

interface StatusStepperProps {
  currentStatus: ProcessingStatus;
}

export function StatusStepper({ currentStatus }: StatusStepperProps) {
  const currentIndex = PROCESSING_STAGES.findIndex(
    (stage) => stage.id === currentStatus
  );

  return (
    <div aria-label="Этапы обработки заявки" className="w-full">
      {/* Desktop horizontal stepper */}
      <ol className="hidden grid-cols-5 gap-3 md:grid">
        {PROCESSING_STAGES.map((stage, index) => {
          const isCompleted =
            index < currentIndex || currentStatus === 'completed';
          const isCurrent =
            index === currentIndex && currentStatus !== 'completed';

          return (
            <li key={stage.id} className="relative flex flex-col">
              {/* Connector line */}
              {index < PROCESSING_STAGES.length - 1 && (
                <div
                  aria-hidden="true"
                  className={`absolute top-3.5 left-7 right-[-0.75rem] h-0.5 ${
                    index < currentIndex ? 'bg-emerald-500' : 'bg-slate-200'
                  }`}
                />
              )}

              <div className="relative z-10 flex items-center gap-2.5">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors ${
                    isCompleted
                      ? 'bg-emerald-600 text-white'
                      : isCurrent
                        ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                        : 'border border-slate-300 bg-white text-slate-400'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4 stroke-[2.5]" />
                  ) : (
                    index + 1
                  )}
                </span>
              </div>

              <div className="mt-2.5 pr-2">
                <p
                  className={`text-xs font-semibold ${
                    isCompleted
                      ? 'text-slate-900'
                      : isCurrent
                        ? 'text-blue-700'
                        : 'text-slate-400'
                  }`}
                >
                  {stage.title}
                </p>
                <p
                  className={`mt-0.5 text-[11px] leading-snug ${
                    isCurrent || isCompleted
                      ? 'text-slate-500'
                      : 'text-slate-400'
                  }`}
                >
                  {stage.description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>

      {/* Mobile compact stepper */}
      <ol className="space-y-2.5 md:hidden">
        {PROCESSING_STAGES.map((stage, index) => {
          const isCompleted =
            index < currentIndex || currentStatus === 'completed';
          const isCurrent =
            index === currentIndex && currentStatus !== 'completed';

          return (
            <li key={stage.id} className="flex items-start gap-3">
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${
                  isCompleted
                    ? 'bg-emerald-600 text-white'
                    : isCurrent
                      ? 'bg-blue-600 text-white ring-4 ring-blue-100'
                      : 'border border-slate-300 bg-white text-slate-400'
                }`}
              >
                {isCompleted ? (
                  <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                ) : (
                  index + 1
                )}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p
                    className={`text-xs font-semibold ${
                      isCurrent
                        ? 'text-blue-700'
                        : isCompleted
                          ? 'text-slate-900'
                          : 'text-slate-400'
                    }`}
                  >
                    {stage.title}
                  </p>
                  {isCurrent && (
                    <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                      Сейчас
                    </span>
                  )}
                </div>
                {(isCurrent || isCompleted) && (
                  <p className="mt-0.5 text-xs text-slate-500">
                    {stage.description}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
