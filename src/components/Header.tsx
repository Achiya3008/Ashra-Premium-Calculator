

interface Props {
  onReset: () => void;
}

export default function Header({ onReset }: Props) {
  return (
    <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center shadow-sm">
            <span className="text-white text-lg">📊</span>
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-900 leading-tight">מחשבון פרמיות ביטוח אשראי יצוא</h1>
            <p className="text-xs text-slate-500">מבוסס שיטת Knaepen — OECD Arrangement</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-colors"
        >
          <span>↺</span>
          איפוס
        </button>
      </div>
    </header>
  );
}
