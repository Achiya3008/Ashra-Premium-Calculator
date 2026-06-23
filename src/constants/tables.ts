import type { CountryRating, SovereignRiskCode, CommercialRiskLevel } from '../types/calculator';

export const KNAEPEN_PARAMS: Record<CountryRating, { a: number; b: number }> = {
  1: { a: 0.100, b: 0.35 },
  2: { a: 0.225, b: 0.35 },
  3: { a: 0.392, b: 0.40 },
  4: { a: 0.585, b: 0.50 },
  5: { a: 0.780, b: 0.80 },
  6: { a: 0.950, b: 1.20 },
  7: { a: 1.120, b: 1.80 },
};

export const COUNTRY_ADJ: Record<CountryRating, number> = {
  1: 0.03, 2: 0.03, 3: 0.03,
  4: 0.04, 5: 0.04,
  6: 0.05, 7: 0.05,
};

export const STANDARD_ADJ: Record<CountryRating, number> = {
  1: 0.0035, 2: 0.0065, 3: 0.0150,
  4: 0.0175, 5: 0.0175,
  6: 0.0200, 7: 0.0200,
};

// Sovereign surcharge (multiplicative, as decimal fraction)
// Code 0 = political only, 1 = sovereign, 2 = low, 3 = medium
export const SOVEREIGN_SURCHARGE: Record<SovereignRiskCode, Record<CountryRating, number>> = {
  0: { 1: -0.10, 2: -0.10, 3: -0.10, 4: -0.10, 5: -0.10, 6: -0.10, 7: -0.10 },
  1: { 1:  0.00, 2:  0.00, 3:  0.00, 4:  0.00, 5:  0.00, 6:  0.00, 7:  0.00 },
  2: { 1:  0.03, 2:  0.03, 3:  0.03, 4:  0.03, 5:  0.05, 6:  0.05, 7:  0.05 },
  3: { 1:  0.10, 2:  0.10, 3:  0.10, 4:  0.10, 5:  0.15, 6:  0.15, 7:  0.15 },
};

// Commercial company surcharge (ADDITIVE, in percentage points — divide by 100 before use)
export const COMMERCIAL_COMPANY_SURCHARGE_PP: Record<CommercialRiskLevel, Record<CountryRating, number>> = {
  1: { 1: 0.50, 2: 0.46, 3: 0.39, 4: 0.34, 5: 0.22, 6: 0.17, 7: 0.10 },
  2: { 1: 1.80, 2: 1.31, 3: 0.88, 4: 0.62, 5: 0.41, 6: 0.31, 7: 0.20 },
  3: { 1: 3.77, 2: 2.35, 3: 1.48, 4: 1.00, 5: 0.64, 6: 0.48, 7: 0.30 },
  4: { 1: 5.29, 2: 3.12, 3: 1.90, 4: 1.25, 5: 0.82, 6: 0.61, 7: 0.40 },
  5: { 1: 7.00, 2: 4.01, 3: 2.41, 4: 1.57, 5: 1.02, 6: 0.74, 7: 0.50 },
};

export const COMMERCIAL_BANK_MULTIPLIER = 0.70;

export const SOVEREIGN_RISK_LABELS: Record<SovereignRiskCode, string> = {
  0: 'פוליטי בלבד',
  1: 'ריבוני',
  2: 'נמוך',
  3: 'בינוני',
};

export const COMMERCIAL_RISK_LABELS: Record<CommercialRiskLevel, string> = {
  1: 'נמוך',
  2: 'נמוך-בינוני',
  3: 'בינוני',
  4: 'בינוני-גבוה',
  5: 'גבוה',
};
