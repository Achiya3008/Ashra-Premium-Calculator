
import type { CalculationResult } from '../../types/calculator';
import { formatPct, formatCurrency } from '../../utils/calculations';

interface Props {
  result: CalculationResult;
}

interface KpiCardProps {
  label: string;
  value: string;
  sub?: string;
  highlight?: boolean;
  color?: 'blue' | 'emerald' | 'violet' | 'amber' | 'slate';
}

function KpiCard({ label, value, sub, highlight, color = 'slate' }: KpiCardProps) {
  const colorMap = {
    blue: 'border-blue-200 bg-blue-50',
    emerald: 'border-emerald-200 bg-emerald-50',
    violet: 'border-violet-200 bg-violet-50',
    amber: 'border-amber-200 bg-amber-50',
    slate: 'border-slate-200 bg-slate-50',
  };
  const valColor = {
    blue: 'text-blue-700',
    emerald: 'text-emerald-700',
    violet: 'text-violet-700',
    amber: 'text-amber-700',
    slate: 'text-slate-700',
  };

  return (
    <div className={`rounded-xl border p-4 ${highlight ? 'border-blue-500 bg-blue-600 shadow-lg' : colorMap[color]}`}>
      <p className={`text-xs font-medium mb-1 ${highlight ? 'text-blue-100' : 'text-slate-500'}`}>{label}</p>
      <p className={`text-xl font-bold num ${highlight ? 'text-white' : valColor[color]}`}>{value}</p>
      {sub && <p className={`text-xs mt-0.5 num ${highlight ? 'text-blue-200' : 'text-slate-400'}`}>{sub}</p>}
    </div>
  );
}

export default function SummaryCards({ result }: Props) {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <KpiCard
          label="פרמיית בסיס Pk"
          value={formatPct(result.Pk)}
          color="slate"
        />
        <KpiCard
          label="אחרי התאמות Ps"
          value={formatPct(result.Ps_political + result.Ps_commercial)}
          color="blue"
        />
        <KpiCard
          label="אחרי סיכון חייב Pr"
          value={formatPct(result.Pr_political + result.Pr_commercial)}
          color="violet"
        />
        <KpiCard
          label="פרמיה סופית Pf"
          value={formatPct(result.Pf_total)}
          sub={result.Pf_commercial > 0 ? `פוליטי: ${formatPct(result.Pf_political)} | מסחרי: ${formatPct(result.Pf_commercial)}` : undefined}
          color="emerald"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <KpiCard
          label="חשיפה מקסימלית"
          value={formatCurrency(result.maxExposure)}
          color="amber"
        />
        <KpiCard
          label="שיעור שנתי"
          value={formatPct(result.annualRate)}
          color="slate"
        />
      </div>

      <div className="rounded-xl border-2 border-blue-600 bg-blue-600 p-4 text-center shadow-lg">
        <p className="text-xs font-medium text-blue-100 mb-1">סה"כ פרמיה לתשלום</p>
        <p className="text-3xl font-bold text-white num tracking-tight">
          {formatCurrency(result.totalPremium)}
        </p>
        <p className="text-sm text-blue-200 mt-1 num">
          {formatPct(result.Pf_total, 3)} × {formatCurrency(result.maxExposure)}
        </p>
      </div>
    </div>
  );
}
