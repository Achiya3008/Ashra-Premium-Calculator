import { useState } from 'react';
import type { CalculationResult } from '../../types/calculator';
import { formatCurrency } from '../../utils/calculations';

interface Props {
  result: CalculationResult;
}

export default function AmortizationTable({ result }: Props) {
  const [open, setOpen] = useState(false);
  const rows = result.amortizationTable;

  const totalPremium = rows.reduce((s, r) => s + r.premiumForPeriod, 0);

  return (
    <div className="border border-slate-200 rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-4 py-3 bg-slate-50 hover:bg-slate-100 transition-colors text-right"
      >
        <div className="flex items-center gap-2">
          <span className="text-sm">📊</span>
          <span className="text-sm font-semibold text-slate-700">לוח סילוקין וחישוב פרמיה</span>
          <span className="text-xs text-slate-400">({rows.length} שורות)</span>
        </div>
        <span className="text-slate-400 text-sm">{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div className="overflow-x-auto scrollbar-thin max-h-80 overflow-y-auto">
          <table className="w-full text-xs" style={{ direction: 'ltr' }}>
            <thead className="sticky top-0 bg-slate-100">
              <tr>
                <th className="py-2 px-2 text-center text-slate-600 font-semibold">Month</th>
                <th className="py-2 px-2 text-right text-slate-600 font-semibold">Delivery</th>
                <th className="py-2 px-2 text-right text-slate-600 font-semibold">Payment</th>
                <th className="py-2 px-2 text-right text-slate-600 font-semibold">Balance</th>
                <th className="py-2 px-2 text-right text-slate-600 font-semibold">Period (yr)</th>
                <th className="py-2 px-2 text-right text-slate-600 font-semibold">Premium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {rows.map((row, i) => (
                <tr
                  key={i}
                  className={
                    row.deliveryAmount > 0 && row.paymentAmount === 0
                      ? 'bg-blue-50'
                      : row.paymentAmount > 0 && row.deliveryAmount === 0
                      ? 'bg-emerald-50'
                      : row.deliveryAmount > 0 && row.paymentAmount > 0
                      ? 'bg-amber-50'
                      : ''
                  }
                >
                  <td className="py-1.5 px-2 text-center text-slate-600">{row.month}</td>
                  <td className="py-1.5 px-2 text-right text-blue-700 num">
                    {row.deliveryAmount > 0 ? formatCurrency(row.deliveryAmount) : '—'}
                  </td>
                  <td className="py-1.5 px-2 text-right text-emerald-700 num">
                    {row.paymentAmount > 0 ? formatCurrency(row.paymentAmount) : '—'}
                  </td>
                  <td className="py-1.5 px-2 text-right font-medium text-slate-800 num">
                    {formatCurrency(row.outstandingBalance)}
                  </td>
                  <td className="py-1.5 px-2 text-right text-slate-600 num">
                    {row.periodDurationYears > 0 ? row.periodDurationYears.toFixed(2) : '—'}
                  </td>
                  <td className="py-1.5 px-2 text-right text-violet-700 font-medium num">
                    {row.premiumForPeriod > 0 ? formatCurrency(row.premiumForPeriod) : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-slate-300 bg-slate-50 font-semibold">
                <td colSpan={5} className="py-2 px-2 text-right text-slate-700">סה"כ פרמיה</td>
                <td className="py-2 px-2 text-right text-violet-800 font-bold num">
                  {formatCurrency(totalPremium)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      )}

      {open && (
        <div className="px-4 py-2 bg-slate-50 border-t border-slate-100 flex gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-100 inline-block"></span>אספקה</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-emerald-100 inline-block"></span>תשלום</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-amber-100 inline-block"></span>גם וגם</span>
        </div>
      )}
    </div>
  );
}
