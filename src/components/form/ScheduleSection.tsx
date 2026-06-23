
import Card from '../ui/Card';
import type { ScheduleRow } from '../../types/calculator';

interface Props {
  title: string;
  icon: string;
  rows: ScheduleRow[];
  onAdd: () => void;
  onUpdate: (id: string, field: 'month' | 'amount', value: number) => void;
  onRemove: (id: string) => void;
  maxRows?: number;
  expectedTotal?: number;
  amountLabel?: string;
  monthLabel?: string;
}

export default function ScheduleSection({
  title, icon, rows, onAdd, onUpdate, onRemove, maxRows = 40,
  expectedTotal, amountLabel = 'סכום', monthLabel = 'חודש',
}: Props) {
  const total = rows.reduce((s, r) => s + (r.amount || 0), 0);
  const diff = expectedTotal !== undefined ? Math.abs(total - expectedTotal) : 0;
  const hasDiscrepancy = expectedTotal !== undefined && expectedTotal > 0 && diff > 1;

  return (
    <Card title={title} icon={icon}>
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="py-2 text-right text-xs font-semibold text-slate-500 w-12">#</th>
              <th className="py-2 px-2 text-right text-xs font-semibold text-slate-500">{monthLabel}</th>
              <th className="py-2 px-2 text-right text-xs font-semibold text-slate-500">{amountLabel}</th>
              <th className="py-2 w-8"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {rows.map((row, idx) => (
              <tr key={row.id} className="group">
                <td className="py-1.5 text-xs text-slate-400 text-right num">{idx + 1}</td>
                <td className="py-1.5 px-2">
                  <input
                    type="number"
                    className="num-input w-full rounded-md border border-slate-200 px-2 py-1.5 text-sm text-slate-800 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-200"
                    value={row.month || ''}
                    min={1}
                    step={6}
                    placeholder="6"
                    onChange={e => onUpdate(row.id, 'month', parseInt(e.target.value) || 0)}
                  />
                </td>
                <td className="py-1.5 px-2">
                  <input
                    type="number"
                    className="num-input w-full rounded-md border border-slate-200 px-2 py-1.5 text-sm text-slate-800 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-200"
                    value={row.amount || ''}
                    min={0}
                    step={1000}
                    placeholder="0"
                    onChange={e => onUpdate(row.id, 'amount', parseFloat(e.target.value) || 0)}
                  />
                </td>
                <td className="py-1.5 text-center">
                  {rows.length > 1 && (
                    <button
                      type="button"
                      onClick={() => onRemove(row.id)}
                      className="text-slate-300 hover:text-red-400 transition-colors text-lg leading-none"
                      aria-label="הסר שורה"
                    >
                      ×
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
          {rows.length > 1 && (
            <tfoot>
              <tr className="border-t border-slate-200">
                <td colSpan={2} className="pt-2 text-xs text-slate-500 font-medium">סה"כ</td>
                <td className="pt-2 px-2 text-sm font-semibold text-slate-800 num text-right">
                  {total.toLocaleString('he-IL')}
                </td>
                <td />
              </tr>
            </tfoot>
          )}
        </table>
      </div>

      {hasDiscrepancy && (
        <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-700">
          <span>⚠️</span>
          <span>
            סה"כ ({total.toLocaleString('he-IL')}) שונה מהסכום הנטו הצפוי ({expectedTotal!.toLocaleString('he-IL')})
          </span>
        </div>
      )}

      {rows.length < maxRows && (
        <button
          type="button"
          onClick={onAdd}
          className="mt-3 flex items-center gap-1.5 rounded-lg border border-dashed border-blue-300 px-3 py-2 text-xs text-blue-600 hover:bg-blue-50 transition-colors w-full justify-center"
        >
          <span className="text-base leading-none">+</span>
          הוסף שורה
        </button>
      )}
    </Card>
  );
}
