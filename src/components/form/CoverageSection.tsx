
import Card from '../ui/Card';
import Input from '../ui/Input';
import Toggle from '../ui/Toggle';
import type { FormInputs } from '../../types/calculator';

interface Props {
  inputs: Pick<FormInputs, 'politicalCoveragePct' | 'commercialCoveragePct' | 'nonStandardProduct'>;
  updateField: <K extends keyof FormInputs>(key: K, value: FormInputs[K]) => void;
}

export default function CoverageSection({ inputs, updateField }: Props) {
  return (
    <Card title="חיסוי ומוצר" icon="🛡️">
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="חיסוי פוליטי (%)"
            value={inputs.politicalCoveragePct}
            onChange={v => updateField('politicalCoveragePct', Math.min(95, Math.max(0, v)))}
            min={0}
            max={95}
            step={1}
            unit="%"
            hint="מקסימום 95% (סטנדרט OECD)"
          />
          <Input
            label="חיסוי מסחרי (%)"
            value={inputs.commercialCoveragePct}
            onChange={v => updateField('commercialCoveragePct', Math.min(90, Math.max(0, v)))}
            min={0}
            max={90}
            step={1}
            unit="%"
            hint="0% = פוליטי בלבד, מקסימום 90%"
          />
        </div>
        {inputs.commercialCoveragePct > inputs.politicalCoveragePct && (
          <div className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
            ⚠️ חיסוי מסחרי לא יכול לעלות על חיסוי פוליטי
          </div>
        )}
        <div className="pt-1">
          <Toggle
            label="מוצר לא-סטנדרטי"
            checked={inputs.nonStandardProduct}
            onChange={v => updateField('nonStandardProduct', v)}
            hint="מוצר שאינו עומד בהגדרת OECD למוצר סטנדרטי — מחיל תוספת פרמיה"
          />
        </div>
      </div>
    </Card>
  );
}
