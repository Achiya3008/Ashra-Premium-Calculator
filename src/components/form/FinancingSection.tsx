
import Card from '../ui/Card';
import Toggle from '../ui/Toggle';
import Input from '../ui/Input';
import type { FormInputs, PaymentType } from '../../types/calculator';

interface Props {
  inputs: Pick<FormInputs, 'premiumFinanced' | 'paymentType' | 'discountInterestRate'>;
  updateField: <K extends keyof FormInputs>(key: K, value: FormInputs[K]) => void;
}

export default function FinancingSection({ inputs, updateField }: Props) {
  return (
    <Card title="מימון ותשלום" icon="💰">
      <div className="space-y-4">
        <Toggle
          label="פרמיה ממומנת"
          checked={inputs.premiumFinanced}
          onChange={v => updateField('premiumFinanced', v)}
          hint="הפרמיה נכללת בקרן ההלוואה — מחיל תוספת מעגלית"
        />

        <div>
          <label className="text-sm font-medium text-slate-700 block mb-2">אופן תשלום פרמיה</label>
          <div className="flex gap-3">
            {[
              { value: 'advance-payment' as PaymentType, label: '⬛ תשלום מראש' },
              { value: 'disbursements' as PaymentType, label: '📤 תשלום ממשיכות' },
            ].map(opt => (
              <button
                key={opt.value}
                type="button"
                onClick={() => updateField('paymentType', opt.value)}
                className={`flex-1 rounded-lg border px-3 py-2.5 text-sm font-medium transition-all ${
                  inputs.paymentType === opt.value
                    ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {inputs.paymentType === 'disbursements' && (
          <Input
            label="ריבית להיוון (%)"
            value={inputs.discountInterestRate}
            onChange={v => updateField('discountInterestRate', Math.max(0, v))}
            min={0}
            step={0.01}
            unit="%"
            hint="ריבית שוק לחישוב תוספת משיכות (ברירת מחדל: 3.75%)"
          />
        )}
      </div>
    </Card>
  );
}
