
import { useCalculator } from './hooks/useCalculator';
import Header from './components/Header';
import CalculatorForm from './components/form/CalculatorForm';
import ResultsPanel from './components/results/ResultsPanel';

export default function App() {
  const {
    inputs, result,
    updateField, updateDebtorType, updateEntityType,
    addDeliveryRow, updateDeliveryRow, removeDeliveryRow,
    addPaymentRow, updatePaymentRow, removePaymentRow,
    resetInputs,
  } = useCalculator();

  return (
    <div className="min-h-screen bg-slate-50">
      <Header onReset={resetInputs} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-[1fr_380px] gap-6 items-start">
          {/* Form — left/top */}
          <CalculatorForm
            inputs={inputs}
            updateField={updateField}
            updateDebtorType={updateDebtorType}
            updateEntityType={updateEntityType}
            addDeliveryRow={addDeliveryRow}
            updateDeliveryRow={updateDeliveryRow}
            removeDeliveryRow={removeDeliveryRow}
            addPaymentRow={addPaymentRow}
            updatePaymentRow={updatePaymentRow}
            removePaymentRow={removePaymentRow}
          />

          {/* Results — right/bottom (sticky on xl) */}
          <div className="xl:sticky xl:top-20">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="flex items-center gap-2 px-5 py-3.5 border-b border-slate-100 bg-slate-50">
                <span className="text-lg">📈</span>
                <h2 className="font-semibold text-slate-800 text-sm tracking-wide">תוצאות החישוב</h2>
                {result?.isValid && (
                  <span className="mr-auto flex items-center gap-1 text-xs text-emerald-600 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span>
                    מחושב
                  </span>
                )}
              </div>
              <div className="p-5">
                <ResultsPanel result={result} />
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between text-xs text-slate-400">
          <span>מחשבון פרמיות ביטוח אשראי יצוא — שיטת Knaepen (OECD)</span>
          <span className="num">v1.0</span>
        </div>
      </footer>
    </div>
  );
}
