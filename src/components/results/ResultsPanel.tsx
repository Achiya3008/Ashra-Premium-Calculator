
import type { CalculationResult } from '../../types/calculator';
import SummaryCards from './SummaryCards';
import CalculationSteps from './CalculationSteps';
import AmortizationTable from './AmortizationTable';

interface Props {
  result: CalculationResult | null;
}

export default function ResultsPanel({ result }: Props) {
  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center h-64 text-slate-400">
        <span className="text-4xl mb-3">🧮</span>
        <p className="text-sm">הזן נתונים לחישוב הפרמיה</p>
      </div>
    );
  }

  if (!result.isValid) {
    return (
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-amber-700 mb-3">
          <span className="text-xl">⚠️</span>
          <span className="text-sm font-semibold">נדרש תיקון בנתונים</span>
        </div>
        {result.errors.map((e, i) => (
          <div key={i} className="rounded-lg bg-amber-50 border border-amber-200 px-3 py-2.5 text-sm text-amber-800">
            {e}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <SummaryCards result={result} />
      <div>
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">פירוט חישוב</h3>
        <CalculationSteps result={result} />
      </div>
      <AmortizationTable result={result} />
    </div>
  );
}
