import { FileCheck2, ShieldAlert } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DemoStateSwitcher } from './components/DemoStateSwitcher';
import { InvoiceSummaryCard } from './components/InvoiceSummaryCard';
import { OrderItemsSection } from './components/OrderItemsSection';
import { OrderStatusBanner } from './components/OrderStatusBanner';
import { PayerRequisitesCard } from './components/PayerRequisitesCard';
import { StatusGuideModal } from './components/StatusGuideModal';
import {
  BASE_ORDER,
  DEFAULT_SCENARIO_ID,
  getScenarioById,
} from './data/scenarios';
import type { PaymentStatus, ProcessingStatus } from './types/order';

export function App() {
  const [scenarioId, setScenarioId] =
    useState<ProcessingStatus>(DEFAULT_SCENARIO_ID);
  const [paymentStatusOverride, setPaymentStatusOverride] =
    useState<PaymentStatus | null>(null);
  const [isStatusGuideOpen, setIsStatusGuideOpen] = useState(false);

  const scenario = useMemo(() => getScenarioById(scenarioId), [scenarioId]);
  const activePaymentStatus = paymentStatusOverride ?? scenario.paymentStatus;

  const { matchedCount, pendingCount, matchedTotalKopecks } = useMemo(() => {
    let matched = 0;
    let pending = 0;
    let sumKopecks = 0;

    for (const item of scenario.items) {
      if (item.status === 'matched' && item.lineTotalKopecks !== null) {
        matched += 1;
        sumKopecks += item.lineTotalKopecks;
      } else {
        pending += 1;
      }
    }

    return {
      matchedCount: matched,
      pendingCount: pending,
      matchedTotalKopecks: sumKopecks,
    };
  }, [scenario.items]);

  const handleSelectScenario = (nextId: ProcessingStatus) => {
    setScenarioId(nextId);
    setPaymentStatusOverride(null);
  };

  const handleReset = () => {
    setScenarioId(DEFAULT_SCENARIO_ID);
    setPaymentStatusOverride(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Interactive demo bar for reviewers */}
      <DemoStateSwitcher
        activeScenarioId={scenarioId}
        paymentStatus={activePaymentStatus}
        onSelectScenario={handleSelectScenario}
        onSelectPaymentStatus={setPaymentStatusOverride}
        onReset={handleReset}
      />

      {/* Portal Top Header */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
              <FileCheck2 className="h-5 w-5" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl">
                  Заявка № {BASE_ORDER.number}
                </h1>
                <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                  Кабинет покупателя
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Покупатель: {BASE_ORDER.payer.name} · ИНН{' '}
                <span className="font-mono">{BASE_ORDER.payer.inn}</span>
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 self-start rounded-lg bg-slate-100 px-3 py-1.5 text-xs text-slate-600 sm:self-auto">
            <ShieldAlert className="h-3.5 w-3.5 text-slate-500" />
            <span>Учебный прототип · счёт не для оплаты</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Status Hero & Stepper */}
        <OrderStatusBanner
          scenario={scenario}
          paymentStatus={activePaymentStatus}
          matchedCount={matchedCount}
          totalCount={BASE_ORDER.totalCount}
          onOpenStatusGuide={() => setIsStatusGuideOpen(true)}
        />

        {/* Responsive 2-column workspace: Items (left) + Summary & Requisites (right) */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Sidebar first on mobile? No — let's put Invoice Summary first on mobile OR right column on desktop so mobile users immediately see Total + Download PDF, then Items, then Requisites! */}
          <aside className="space-y-6 lg:sticky lg:top-6 lg:order-2 lg:col-span-4">
            <InvoiceSummaryCard
              invoice={BASE_ORDER.invoice}
              scenario={scenario}
              paymentStatus={activePaymentStatus}
              matchedCount={matchedCount}
              pendingCount={pendingCount}
              totalCount={BASE_ORDER.totalCount}
              matchedTotalKopecks={matchedTotalKopecks}
            />
            <PayerRequisitesCard payer={BASE_ORDER.payer} />
          </aside>

          <div className="lg:order-1 lg:col-span-8">
            <OrderItemsSection
              items={scenario.items}
              matchedCount={matchedCount}
              pendingCount={pendingCount}
              matchedTotalKopecks={matchedTotalKopecks}
            />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            Кабинет покупателя · Заявка № {BASE_ORDER.number} (
            {BASE_ORDER.invoice.number})
          </p>
          <p>
            Все реквизиты и документы учебные; счёт не предназначен для оплаты.
          </p>
        </div>
      </footer>

      <StatusGuideModal
        isOpen={isStatusGuideOpen}
        onClose={() => setIsStatusGuideOpen(false)}
      />
    </div>
  );
}

export default App;
