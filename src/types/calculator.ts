export type CountryRating = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type DebtorType = 'government' | 'commercial';

export type EntityType =
  | 'sovereign'
  | 'sub-sovereign'
  | 'state-company'
  | 'government-bank'
  | 'commercial-company'
  | 'commercial-bank';

export type SovereignRiskCode = 0 | 1 | 2 | 3;
export type NonSovereignGovRiskCode = 0 | 2 | 3;
export type CommercialRiskLevel = 1 | 2 | 3 | 4 | 5;

export type PaymentType = 'advance-payment' | 'disbursements';

export interface ScheduleRow {
  id: string;
  month: number;
  amount: number;
}

export interface FormInputs {
  transactionAmount: number;
  advancePaymentPct: number;
  countryRating: CountryRating;
  deliverySchedule: ScheduleRow[];
  paymentSchedule: ScheduleRow[];
  nonStandardProduct: boolean;
  debtorType: DebtorType;
  entityType: EntityType;
  sovereignRiskCode: SovereignRiskCode;
  nonSovereignGovRiskCode: NonSovereignGovRiskCode;
  commercialRiskLevel: CommercialRiskLevel;
  politicalCoveragePct: number;
  commercialCoveragePct: number;
  premiumFinanced: boolean;
  paymentType: PaymentType;
  discountInterestRate: number;
}

export interface AmortizationRow {
  month: number;
  deliveryAmount: number;
  paymentAmount: number;
  outstandingBalance: number;
  periodDurationYears: number;
  premiumForPeriod: number;
}

export interface CalculationResult {
  isValid: boolean;
  errors: string[];

  // Step 1
  netAmount: number;
  weightedAvgDeliveryMonth: number;
  maxPaymentMonth: number;
  riskYears: number;

  // Step 2
  a: number;
  b: number;
  Pk: number;

  // Step 3
  countryAdj: number;
  coverageAdjPolitical: number;
  coverageAdjCommercial: number;
  standardAdj: number;
  Ps_political: number;
  Ps_commercial: number;

  // Step 4
  debtorSurcharge: number;
  Pr_political: number;
  Pr_commercial: number;

  // Step 5
  financingSurcharge_political: number;
  financingSurcharge_commercial: number;
  disbursementSurcharge: number;
  disbursementPeriodYears: number;
  Pf_political: number;
  Pf_commercial: number;

  // Step 6
  Pf_total: number;
  maxExposure: number;
  totalPremium: number;
  annualRate: number;

  amortizationTable: AmortizationRow[];
}

export const DEFAULT_INPUTS: FormInputs = {
  transactionAmount: 0,
  advancePaymentPct: 15,
  countryRating: 5,
  deliverySchedule: [{ id: '1', month: 6, amount: 0 }],
  paymentSchedule: [{ id: '1', month: 12, amount: 0 }],
  nonStandardProduct: false,
  debtorType: 'government',
  entityType: 'state-company',
  sovereignRiskCode: 1,
  nonSovereignGovRiskCode: 3,
  commercialRiskLevel: 1,
  politicalCoveragePct: 95,
  commercialCoveragePct: 0,
  premiumFinanced: false,
  paymentType: 'advance-payment',
  discountInterestRate: 3.75,
};
