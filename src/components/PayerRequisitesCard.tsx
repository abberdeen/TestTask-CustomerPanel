import { Building2, Check, Copy, Mail, MapPin } from 'lucide-react';
import { useState } from 'react';
import type { OrderPayer } from '../types/order';

interface PayerRequisitesCardProps {
  payer: OrderPayer;
}

export function PayerRequisitesCard({ payer }: PayerRequisitesCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyRequisites = async () => {
    const text = [
      payer.name,
      `ИНН: ${payer.inn}`,
      `КПП: ${payer.kpp}`,
      `Адрес: ${payer.address}`,
      `Email: ${payer.email}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API may be unavailable in non-HTTPS contexts
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <Building2 className="h-4 w-4 text-slate-500" />
          <h3 className="text-sm font-semibold text-slate-900">
            Реквизиты плательщика
          </h3>
        </div>
        <button
          type="button"
          onClick={handleCopyRequisites}
          className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900"
          title="Скопировать реквизиты"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              <span className="text-emerald-700">Скопировано</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Копировать</span>
            </>
          )}
        </button>
      </div>

      <p className="mt-3 text-base font-semibold text-slate-900">
        {payer.name}
      </p>

      <dl className="mt-3 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 text-xs">
        <div>
          <dt className="text-slate-500">ИНН</dt>
          <dd className="mt-0.5 font-mono font-medium text-slate-900 tabular-nums">
            {payer.inn}
          </dd>
        </div>
        <div>
          <dt className="text-slate-500">КПП</dt>
          <dd className="mt-0.5 font-mono font-medium text-slate-900 tabular-nums">
            {payer.kpp}
          </dd>
        </div>
      </dl>

      <div className="mt-3.5 space-y-2 text-xs text-slate-600">
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
          <span>{payer.address}</span>
        </div>
        <div className="flex items-center gap-2">
          <Mail className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          <a
            href={`mailto:${payer.email}`}
            className="text-blue-600 hover:underline"
          >
            {payer.email}
          </a>
        </div>
      </div>

      {payer.isFictional && (
        <div className="mt-4 border-t border-slate-100 pt-3">
          <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-600">
            Учебные реквизиты
          </span>
          <p className="mt-1.5 text-[11px] leading-relaxed text-slate-400">
            {payer.note}
          </p>
        </div>
      )}
    </section>
  );
}
