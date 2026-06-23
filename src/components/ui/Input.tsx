

interface InputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  unit?: string;
  hint?: string;
  className?: string;
}

export default function Input({
  label, value, onChange, min, max, step = 1, unit, hint, className = '',
}: InputProps) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <div className="relative flex items-center">
        <input
          type="number"
          className="num-input w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
          value={value === 0 ? '' : value}
          min={min}
          max={max}
          step={step}
          placeholder="0"
          onChange={e => {
            const v = parseFloat(e.target.value);
            onChange(isNaN(v) ? 0 : v);
          }}
        />
        {unit && (
          <span className="pointer-events-none absolute left-3 text-sm text-slate-400 num">{unit}</span>
        )}
      </div>
      {hint && <p className="text-xs text-slate-400">{hint}</p>}
    </div>
  );
}
