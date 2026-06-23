
import Card from '../ui/Card';
import Select from '../ui/Select';
import type { FormInputs, DebtorType, EntityType, SovereignRiskCode, NonSovereignGovRiskCode, CommercialRiskLevel } from '../../types/calculator';
import { SOVEREIGN_RISK_LABELS, COMMERCIAL_RISK_LABELS } from '../../constants/tables';

interface Props {
  inputs: Pick<FormInputs, 'debtorType' | 'entityType' | 'sovereignRiskCode' | 'nonSovereignGovRiskCode' | 'commercialRiskLevel'>;
  updateDebtorType: (type: DebtorType) => void;
  updateEntityType: (type: EntityType) => void;
  updateField: <K extends keyof FormInputs>(key: K, value: FormInputs[K]) => void;
}

const GOV_ENTITY_OPTIONS: { value: EntityType; label: string }[] = [
  { value: 'sovereign', label: 'ריבוני (Sovereign)' },
  { value: 'sub-sovereign', label: 'תת-ריבוני (Sub-Sovereign)' },
  { value: 'state-company', label: 'חברה ממשלתית' },
  { value: 'government-bank', label: 'בנק ממשלתי' },
];

const COM_ENTITY_OPTIONS: { value: EntityType; label: string }[] = [
  { value: 'commercial-company', label: 'חברה מסחרית' },
  { value: 'commercial-bank', label: 'בנק מסחרי' },
];

const SOVEREIGN_RISK_OPTIONS: { value: SovereignRiskCode; label: string }[] = (
  [0, 1, 2, 3] as SovereignRiskCode[]
).map(c => ({ value: c, label: SOVEREIGN_RISK_LABELS[c] }));

const NON_SOVEREIGN_RISK_OPTIONS: { value: NonSovereignGovRiskCode; label: string }[] = (
  [0, 2, 3] as NonSovereignGovRiskCode[]
).map(c => ({ value: c, label: SOVEREIGN_RISK_LABELS[c] }));

const COMMERCIAL_RISK_OPTIONS: { value: CommercialRiskLevel; label: string }[] = (
  [1, 2, 3, 4, 5] as CommercialRiskLevel[]
).map(c => ({ value: c, label: COMMERCIAL_RISK_LABELS[c] }));

export default function DebtorSection({ inputs, updateDebtorType, updateEntityType, updateField }: Props) {
  const isSovereign = inputs.entityType === 'sovereign' || inputs.entityType === 'sub-sovereign';
  const isGovernment = inputs.debtorType === 'government';

  return (
    <Card title="פרטי החייב" icon="🏦">
      <div className="space-y-4">
        {/* Debtor type toggle */}
        <div>
          <label className="text-sm font-medium text-slate-700 block mb-2">סוג חייב</label>
          <div className="flex gap-3">
            {[
              { value: 'government' as DebtorType, label: '🏛️ ממשלתי' },
              { value: 'commercial' as DebtorType, label: '🏢 מסחרי' },
            ].map(opt => (
              <button
                key={opt.value}
                type="button"
                onClick={() => updateDebtorType(opt.value)}
                className={`flex-1 rounded-lg border px-4 py-2.5 text-sm font-medium transition-all ${
                  inputs.debtorType === opt.value
                    ? 'border-blue-600 bg-blue-600 text-white shadow-sm'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-blue-50'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="סוג ישות"
            value={inputs.entityType}
            options={isGovernment ? GOV_ENTITY_OPTIONS : COM_ENTITY_OPTIONS}
            onChange={v => updateEntityType(v as EntityType)}
          />

          {isGovernment && isSovereign && (
            <Select
              label="רמת סיכון"
              value={inputs.sovereignRiskCode}
              options={SOVEREIGN_RISK_OPTIONS}
              onChange={v => updateField('sovereignRiskCode', Number(v) as SovereignRiskCode)}
            />
          )}

          {isGovernment && !isSovereign && (
            <Select
              label="רמת סיכון"
              value={inputs.nonSovereignGovRiskCode}
              options={NON_SOVEREIGN_RISK_OPTIONS}
              onChange={v => updateField('nonSovereignGovRiskCode', Number(v) as NonSovereignGovRiskCode)}
            />
          )}

          {!isGovernment && (
            <Select
              label="רמת סיכון"
              value={inputs.commercialRiskLevel}
              options={COMMERCIAL_RISK_OPTIONS}
              onChange={v => updateField('commercialRiskLevel', Number(v) as CommercialRiskLevel)}
            />
          )}
        </div>
      </div>
    </Card>
  );
}
