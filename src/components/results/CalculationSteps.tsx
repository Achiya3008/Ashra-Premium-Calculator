import { useState } from 'react';
import type { CalculationResult } from '../../types/calculator';
import { formatPct } from '../../utils/calculations';

interface Props {
  result: CalculationResult;
}

interface StepProps {
  title: string;
  badge: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

function Step({ title, badge, children, defaultOpen = false }: StepProps) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border border-slate-200 rounded-lg overflow-hidden">
      <button
        type="button"
        className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 hover:bg-slate-100 transition-colors text-right"
        onClick={() => setOpen(o => !o)}
      >
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-100 text-blue-700 text-xs font-bold">{badge}</span>
          <span className="text-sm font-semibold text-slate-700">{title}</span>
        </div>
        <span className="text-slate-400 text-sm">{open ? '▲' : '▼'}</span>
      </button>
      {open && <div className="px-4 py-3 bg-white">{children}</div>}
    </div>
  );
}

function Row({ label, value, formula }: { label: string; value: string; formula?: string }) {
  return (
    <div className="flex items-start justify-between py-1.5 border-b border-slate-50 last:border-0">
      <div>
        <span className="text-xs text-slate-600">{label}</span>
        {formula && <span className="block text-xs text-slate-400 num mt-0.5">{formula}</span>}
      </div>
      <span className="text-sm font-semibold text-slate-800 num ml-4 shrink-0">{value}</span>
    </div>
  );
}

export default function CalculationSteps({ result }: Props) {
  return (
    <div className="space-y-2">
      <Step badge="1" title="תקופת סיכון ו-Pk" defaultOpen>
        <Row label="ממוצע משוקלל אספקה" value={`חודש ${result.weightedAvgDeliveryMonth.toFixed(1)}`}
          formula="SUMPRODUCT(חודשים, סכומים) / SUM(סכומים)" />
        <Row label="תשלום אחרון" value={`חודש ${result.maxPaymentMonth}`} />
        <Row label="שנות סיכון" value={`${result.riskYears.toFixed(3)} שנים`}
          formula={`(${result.maxPaymentMonth} − ${result.weightedAvgDeliveryMonth.toFixed(1)}) / 12`} />
        <Row label="מקדמי Knaepen" value={`a=${result.a}, b=${result.b}`} />
        <Row label="Pk (פרמיית בסיס)" value={formatPct(result.Pk)}
          formula={`(${result.a} × ${result.riskYears.toFixed(3)} + ${result.b}) / 100`} />
      </Step>

      <Step badge="2" title="Ps — התאמות פרמיית בסיס">
        <Row label="התאמת דירוג מדינה" value={formatPct(result.countryAdj)} />
        <Row label="התאמת חיסוי (פוליטי)" value={formatPct(result.coverageAdjPolitical)}
          formula="(חיסוי_פוליטי − חיסוי_מסחרי) / 95% − 1" />
        {result.Ps_commercial > 0 && (
          <Row label="התאמת חיסוי (מסחרי)" value={formatPct(result.coverageAdjCommercial)}
            formula="חיסוי_מסחרי / 95% − 1" />
        )}
        {result.standardAdj > 0 && (
          <Row label="תוספת מוצר לא-סטנדרטי" value={formatPct(result.standardAdj)} />
        )}
        <Row label="Ps פוליטי" value={formatPct(result.Ps_political)}
          formula={`${formatPct(result.Pk)} × (1+${formatPct(result.countryAdj)}) × (1+${formatPct(result.coverageAdjPolitical)}) × (1+${formatPct(result.standardAdj)})`} />
        {result.Ps_commercial > 0 && (
          <Row label="Ps מסחרי" value={formatPct(result.Ps_commercial)} />
        )}
      </Step>

      <Step badge="3" title="Pr — תוספת סיכון חייב">
        <Row label="תוספת סיכון" value={
          result.debtorSurcharge > 0.01 || result.debtorSurcharge < 0
            ? formatPct(result.debtorSurcharge)
            : `${(result.debtorSurcharge * 100).toFixed(3)} pp`
        } />
        <Row label="Pr פוליטי" value={formatPct(result.Pr_political)} />
        {result.Pr_commercial > 0 && (
          <Row label="Pr מסחרי" value={formatPct(result.Pr_commercial)} />
        )}
      </Step>

      <Step badge="4" title="Pf — תוספות מימון">
        {result.financingSurcharge_political > 0 ? (
          <Row label="תוספת מימון פרמיה (פוליטי)" value={formatPct(result.financingSurcharge_political)}
            formula={`100 / (100 − ${formatPct(result.Pr_political)}) − 1`} />
        ) : (
          <Row label="מימון פרמיה" value="לא ממומן" />
        )}
        {result.disbursementSurcharge > 0 ? (
          <Row label="תוספת משיכות" value={formatPct(result.disbursementSurcharge)}
            formula={`(1 + r)^${result.disbursementPeriodYears.toFixed(3)} − 1`} />
        ) : (
          <Row label="סוג תשלום" value="תשלום מראש" />
        )}
        <Row label="Pf פוליטי" value={formatPct(result.Pf_political)} />
        {result.Pf_commercial > 0 && (
          <Row label="Pf מסחרי" value={formatPct(result.Pf_commercial)} />
        )}
        <div className="mt-2 pt-2 border-t border-slate-100">
          <Row label="Pf_total (פוליטי + מסחרי)" value={formatPct(result.Pf_total)} />
        </div>
      </Step>
    </div>
  );
}
