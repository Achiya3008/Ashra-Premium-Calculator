
import Card from '../ui/Card';
import Input from '../ui/Input';
import Select from '../ui/Select';
import type { CountryRating, FormInputs } from '../../types/calculator';

interface Props {
  inputs: Pick<FormInputs, 'transactionAmount' | 'advancePaymentPct' | 'countryRating'>;
  updateField: <K extends keyof FormInputs>(key: K, value: FormInputs[K]) => void;
}

const ratingOptions = [1, 2, 3, 4, 5, 6, 7].map(r => ({
  value: r as CountryRating,
  label: `${r} — ${['סיכון נמוך מאוד', 'נמוך', 'בינוני-נמוך', 'בינוני', 'בינוני-גבוה', 'גבוה', 'גבוה מאוד'][r - 1]}`,
}));

export default function TransactionSection({ inputs, updateField }: Props) {
  return (
    <Card title="פרטי העסקה" icon="📋">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Input
          label="סכום העסקה"
          value={inputs.transactionAmount}
          onChange={v => updateField('transactionAmount', v)}
          min={0}
          step={1000}
          hint="ערך כולל של החוזה"
        />
        <Input
          label="אחוז מקדמה (%)"
          value={inputs.advancePaymentPct}
          onChange={v => updateField('advancePaymentPct', Math.min(100, Math.max(0, v)))}
          min={0}
          max={100}
          step={0.5}
          unit="%"
          hint="ברירת מחדל: 15%"
        />
        <Select
          label="דירוג מדינת היעד"
          value={inputs.countryRating}
          options={ratingOptions}
          onChange={v => updateField('countryRating', v as CountryRating)}
          hint="1=סיכון נמוך, 7=סיכון גבוה"
        />
      </div>
    </Card>
  );
}
