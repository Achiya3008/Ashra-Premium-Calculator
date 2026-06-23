
import TransactionSection from './TransactionSection';
import ScheduleSection from './ScheduleSection';
import DebtorSection from './DebtorSection';
import CoverageSection from './CoverageSection';
import FinancingSection from './FinancingSection';
import type { FormInputs, ScheduleRow, DebtorType, EntityType } from '../../types/calculator';

interface Props {
  inputs: FormInputs;
  updateField: <K extends keyof FormInputs>(key: K, value: FormInputs[K]) => void;
  updateDebtorType: (type: DebtorType) => void;
  updateEntityType: (type: EntityType) => void;
  addDeliveryRow: () => void;
  updateDeliveryRow: (id: string, field: keyof Omit<ScheduleRow, 'id'>, value: number) => void;
  removeDeliveryRow: (id: string) => void;
  addPaymentRow: () => void;
  updatePaymentRow: (id: string, field: keyof Omit<ScheduleRow, 'id'>, value: number) => void;
  removePaymentRow: (id: string) => void;
}

export default function CalculatorForm({
  inputs, updateField, updateDebtorType, updateEntityType,
  addDeliveryRow, updateDeliveryRow, removeDeliveryRow,
  addPaymentRow, updatePaymentRow, removePaymentRow,
}: Props) {
  const netAmount = inputs.transactionAmount * (1 - inputs.advancePaymentPct / 100);

  return (
    <div className="space-y-4">
      <TransactionSection
        inputs={{ transactionAmount: inputs.transactionAmount, advancePaymentPct: inputs.advancePaymentPct, countryRating: inputs.countryRating }}
        updateField={updateField}
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ScheduleSection
          title="לוח אספקות"
          icon="🚢"
          rows={inputs.deliverySchedule}
          onAdd={addDeliveryRow}
          onUpdate={updateDeliveryRow}
          onRemove={removeDeliveryRow}
          expectedTotal={inputs.transactionAmount > 0 ? netAmount : undefined}
          amountLabel="סכום אספקה"
          monthLabel="חודש"
        />
        <ScheduleSection
          title="לוח תשלומים"
          icon="💳"
          rows={inputs.paymentSchedule}
          onAdd={addPaymentRow}
          onUpdate={updatePaymentRow}
          onRemove={removePaymentRow}
          expectedTotal={inputs.transactionAmount > 0 ? netAmount : undefined}
          amountLabel="סכום תשלום"
          monthLabel="חודש"
        />
      </div>

      <DebtorSection
        inputs={{ debtorType: inputs.debtorType, entityType: inputs.entityType, sovereignRiskCode: inputs.sovereignRiskCode, nonSovereignGovRiskCode: inputs.nonSovereignGovRiskCode, commercialRiskLevel: inputs.commercialRiskLevel }}
        updateDebtorType={updateDebtorType}
        updateEntityType={updateEntityType}
        updateField={updateField}
      />

      <CoverageSection
        inputs={{ politicalCoveragePct: inputs.politicalCoveragePct, commercialCoveragePct: inputs.commercialCoveragePct, nonStandardProduct: inputs.nonStandardProduct }}
        updateField={updateField}
      />

      <FinancingSection
        inputs={{ premiumFinanced: inputs.premiumFinanced, paymentType: inputs.paymentType, discountInterestRate: inputs.discountInterestRate }}
        updateField={updateField}
      />
    </div>
  );
}
