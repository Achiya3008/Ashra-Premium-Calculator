import type { FormInputs, CalculationResult, AmortizationRow } from '../types/calculator';
import {
  KNAEPEN_PARAMS,
  COUNTRY_ADJ,
  STANDARD_ADJ,
  SOVEREIGN_SURCHARGE,
  COMMERCIAL_COMPANY_SURCHARGE_PP,
  COMMERCIAL_BANK_MULTIPLIER,
} from '../constants/tables';

export function computePremium(inputs: FormInputs): CalculationResult {
  const errors: string[] = [];

  // ── Validation ──────────────────────────────────────────────────────────────
  if (inputs.transactionAmount <= 0) errors.push('סכום העסקה חייב להיות גדול מ-0');

  const validDeliveries = inputs.deliverySchedule.filter(r => r.month > 0 && r.amount > 0);
  const validPayments = inputs.paymentSchedule.filter(r => r.month > 0 && r.amount > 0);

  if (validDeliveries.length === 0) errors.push('יש להזין לפחות שורת אספקה אחת');
  if (validPayments.length === 0) errors.push('יש להזין לפחות שורת תשלום אחת');
  if (inputs.politicalCoveragePct < inputs.commercialCoveragePct)
    errors.push('אחוז חיסוי פוליטי חייב להיות גדול או שווה לאחוז חיסוי מסחרי');

  if (errors.length > 0) {
    return emptyResult(errors);
  }

  // ── Step 1: Net amount & risk years ─────────────────────────────────────────
  const netAmount = inputs.transactionAmount * (1 - inputs.advancePaymentPct / 100);

  const totalDelivery = validDeliveries.reduce((s, r) => s + r.amount, 0);
  const weightedSum = validDeliveries.reduce((s, r) => s + r.month * r.amount, 0);
  const weightedAvgDeliveryMonth = totalDelivery > 0 ? weightedSum / totalDelivery : 0;

  const maxPaymentMonth = Math.max(...validPayments.map(r => r.month));
  const riskYears = (maxPaymentMonth - weightedAvgDeliveryMonth) / 12;

  if (riskYears <= 0) {
    return emptyResult(['תקופת הסיכון חייבת להיות חיובית — בדוק שתשלומים מבוצעים אחרי האספקות']);
  }

  // ── Step 2: Pk ───────────────────────────────────────────────────────────────
  const { a, b } = KNAEPEN_PARAMS[inputs.countryRating];
  const Pk = (a * riskYears + b) / 100;

  // ── Step 3: Ps ───────────────────────────────────────────────────────────────
  const countryAdj = COUNTRY_ADJ[inputs.countryRating];
  const standardAdj = inputs.nonStandardProduct ? STANDARD_ADJ[inputs.countryRating] : 0;

  const polPct = inputs.politicalCoveragePct / 100;
  const comPct = inputs.commercialCoveragePct / 100;

  // Political: coverage_adj = (pol - com) / 0.95 - 1
  const coverageAdjPolitical = (polPct - comPct) / 0.95 - 1;
  const Ps_political = Pk * (1 + countryAdj) * (1 + coverageAdjPolitical) * (1 + standardAdj);

  // Commercial: coverage_adj = com / 0.95 - 1 (only when com > 0)
  const coverageAdjCommercial = comPct > 0 ? comPct / 0.95 - 1 : 0;
  const Ps_commercial = comPct > 0
    ? Pk * (1 + countryAdj) * (1 + coverageAdjCommercial) * (1 + standardAdj)
    : 0;

  // ── Step 4: Pr ───────────────────────────────────────────────────────────────
  let debtorSurcharge = 0;
  let Pr_political = Ps_political;
  let Pr_commercial = Ps_commercial;

  if (inputs.debtorType === 'government') {
    if (inputs.entityType === 'sovereign' || inputs.entityType === 'sub-sovereign') {
      debtorSurcharge = SOVEREIGN_SURCHARGE[inputs.sovereignRiskCode][inputs.countryRating];
    } else {
      // state-company or government-bank — same table, codes 0/2/3 only
      debtorSurcharge = SOVEREIGN_SURCHARGE[inputs.nonSovereignGovRiskCode][inputs.countryRating];
    }
    Pr_political = Ps_political * (1 + debtorSurcharge);
    Pr_commercial = comPct > 0 ? Ps_commercial * (1 + debtorSurcharge) : 0;
  } else {
    // Commercial debtor — ADDITIVE surcharge in percentage points
    const tablePP = COMMERCIAL_COMPANY_SURCHARGE_PP[inputs.commercialRiskLevel][inputs.countryRating];
    const multiplier = inputs.entityType === 'commercial-bank' ? COMMERCIAL_BANK_MULTIPLIER : 1;
    const surcharge_pp = (tablePP * multiplier) / 100;
    debtorSurcharge = surcharge_pp;

    Pr_political = Ps_political + surcharge_pp;
    Pr_commercial = comPct > 0 ? Ps_commercial + surcharge_pp : 0;
  }

  // ── Step 5: Pf ───────────────────────────────────────────────────────────────
  let financingSurcharge_political = 0;
  let financingSurcharge_commercial = 0;

  if (inputs.premiumFinanced) {
    if (Pr_political * 100 >= 99) {
      return emptyResult(['שיעור הפרמיה גבוה מדי לחישוב מימון (Pr ≥ 99%)']);
    }
    financingSurcharge_political = 100 / (100 - Pr_political * 100) - 1;
    if (comPct > 0 && Pr_commercial * 100 < 99) {
      financingSurcharge_commercial = 100 / (100 - Pr_commercial * 100) - 1;
    }
  }

  let disbursementSurcharge = 0;
  let disbursementPeriodYears = 0;

  if (inputs.paymentType === 'disbursements') {
    disbursementPeriodYears = (weightedAvgDeliveryMonth * (1 - inputs.advancePaymentPct / 100)) / 12;
    disbursementSurcharge = Math.pow(1 + inputs.discountInterestRate / 100, disbursementPeriodYears) - 1;
  }

  const Pf_political = Pr_political * (1 + financingSurcharge_political) * (1 + disbursementSurcharge);
  const Pf_commercial = comPct > 0
    ? Pr_commercial * (1 + financingSurcharge_commercial) * (1 + disbursementSurcharge)
    : 0;

  // ── Step 6: Combine ──────────────────────────────────────────────────────────
  const Pf_total = Pf_political + Pf_commercial;

  // ── Amortization table ───────────────────────────────────────────────────────
  const amortizationTable = buildAmortizationTable(
    validDeliveries,
    validPayments,
    netAmount,
    Pf_total,
    riskYears,
  );

  const maxExposure = amortizationTable.reduce((m, r) => Math.max(m, r.outstandingBalance), 0);
  const totalPremium = Pf_total * maxExposure;

  // Annual rate for display (premium per unit of exposure per year)
  const sumBalanceDuration = amortizationTable.reduce(
    (s, r) => s + r.outstandingBalance * r.periodDurationYears, 0
  );
  const annualRate = sumBalanceDuration > 0 ? totalPremium / sumBalanceDuration : 0;

  return {
    isValid: true,
    errors: [],
    netAmount,
    weightedAvgDeliveryMonth,
    maxPaymentMonth,
    riskYears,
    a, b, Pk,
    countryAdj,
    coverageAdjPolitical,
    coverageAdjCommercial,
    standardAdj,
    Ps_political,
    Ps_commercial,
    debtorSurcharge,
    Pr_political,
    Pr_commercial,
    financingSurcharge_political,
    financingSurcharge_commercial,
    disbursementSurcharge,
    disbursementPeriodYears,
    Pf_political,
    Pf_commercial,
    Pf_total,
    maxExposure,
    totalPremium,
    annualRate,
    amortizationTable,
  };
}

function buildAmortizationTable(
  deliveries: { month: number; amount: number }[],
  payments: { month: number; amount: number }[],
  _netAmount: number,
  Pf_total: number,
  _riskYears: number,
): AmortizationRow[] {
  // Merge all months
  const monthSet = new Set<number>();
  deliveries.forEach(r => monthSet.add(r.month));
  payments.forEach(r => monthSet.add(r.month));
  const months = Array.from(monthSet).sort((a, b) => a - b);

  // Build delivery/payment maps
  const deliveryMap: Record<number, number> = {};
  deliveries.forEach(r => { deliveryMap[r.month] = (deliveryMap[r.month] ?? 0) + r.amount; });
  const paymentMap: Record<number, number> = {};
  payments.forEach(r => { paymentMap[r.month] = (paymentMap[r.month] ?? 0) + r.amount; });

  // Annual rate such that sum(balance * duration) * annualRate = Pf_total * maxExposure
  // We compute it in two passes: first get balances, then compute max exposure, then distribute

  const rows: Omit<AmortizationRow, 'premiumForPeriod'>[] = [];
  let cumulativeDelivery = 0;
  let cumulativePayment = 0;

  for (let i = 0; i < months.length; i++) {
    const month = months[i];
    const deliveryAmount = deliveryMap[month] ?? 0;
    const paymentAmount = paymentMap[month] ?? 0;
    cumulativeDelivery += deliveryAmount;
    cumulativePayment += paymentAmount;
    const outstandingBalance = Math.max(0, cumulativeDelivery - cumulativePayment);

    const nextMonth = i < months.length - 1 ? months[i + 1] : month;
    const periodDurationYears = outstandingBalance > 0 && i < months.length - 1
      ? (nextMonth - month) / 12
      : 0;

    rows.push({ month, deliveryAmount, paymentAmount, outstandingBalance, periodDurationYears });
  }

  const maxExposure = rows.reduce((m, r) => Math.max(m, r.outstandingBalance), 0);
  const totalPremium = Pf_total * maxExposure;
  const sumBalanceDuration = rows.reduce((s, r) => s + r.outstandingBalance * r.periodDurationYears, 0);
  const annualRate = sumBalanceDuration > 0 ? totalPremium / sumBalanceDuration : 0;

  return rows.map(r => ({
    ...r,
    premiumForPeriod: r.outstandingBalance * r.periodDurationYears * annualRate,
  }));
}

function emptyResult(errors: string[]): CalculationResult {
  return {
    isValid: false, errors,
    netAmount: 0, weightedAvgDeliveryMonth: 0, maxPaymentMonth: 0, riskYears: 0,
    a: 0, b: 0, Pk: 0,
    countryAdj: 0, coverageAdjPolitical: 0, coverageAdjCommercial: 0, standardAdj: 0,
    Ps_political: 0, Ps_commercial: 0,
    debtorSurcharge: 0, Pr_political: 0, Pr_commercial: 0,
    financingSurcharge_political: 0, financingSurcharge_commercial: 0,
    disbursementSurcharge: 0, disbursementPeriodYears: 0,
    Pf_political: 0, Pf_commercial: 0,
    Pf_total: 0, maxExposure: 0, totalPremium: 0, annualRate: 0,
    amortizationTable: [],
  };
}

export function formatPct(value: number, decimals = 3): string {
  return (value * 100).toFixed(decimals) + '%';
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('he-IL', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}
