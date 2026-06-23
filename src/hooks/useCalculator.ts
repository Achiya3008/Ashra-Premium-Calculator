import { useState, useEffect, useRef, useCallback } from 'react';
import type {
  FormInputs, CalculationResult, ScheduleRow,
  DebtorType, EntityType, CountryRating,
} from '../types/calculator';
import { DEFAULT_INPUTS } from '../types/calculator';
import { computePremium } from '../utils/calculations';

let _idCounter = 2;
function nextId(): string {
  return String(++_idCounter);
}

export function useCalculator() {
  const [inputs, setInputs] = useState<FormInputs>(DEFAULT_INPUTS);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setResult(computePremium(inputs));
    }, 150);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [inputs]);

  const updateField = useCallback(<K extends keyof FormInputs>(key: K, value: FormInputs[K]) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  }, []);

  const updateDebtorType = useCallback((debtorType: DebtorType) => {
    setInputs(prev => ({
      ...prev,
      debtorType,
      entityType: debtorType === 'government' ? 'state-company' : 'commercial-company',
      sovereignRiskCode: 1,
      nonSovereignGovRiskCode: 3,
      commercialRiskLevel: 1,
    }));
  }, []);

  const updateEntityType = useCallback((entityType: EntityType) => {
    setInputs(prev => ({
      ...prev,
      entityType,
      sovereignRiskCode: 1,
      nonSovereignGovRiskCode: 3,
      commercialRiskLevel: 1,
    }));
  }, []);

  const updateCountryRating = useCallback((rating: CountryRating) => {
    setInputs(prev => ({ ...prev, countryRating: rating }));
  }, []);

  // Delivery schedule
  const addDeliveryRow = useCallback(() => {
    setInputs(prev => {
      const lastMonth = prev.deliverySchedule.length > 0
        ? Math.max(...prev.deliverySchedule.map(r => r.month))
        : 0;
      return {
        ...prev,
        deliverySchedule: [...prev.deliverySchedule, { id: nextId(), month: lastMonth + 6, amount: 0 }],
      };
    });
  }, []);

  const updateDeliveryRow = useCallback((id: string, field: keyof Omit<ScheduleRow, 'id'>, value: number) => {
    setInputs(prev => ({
      ...prev,
      deliverySchedule: prev.deliverySchedule.map(r => r.id === id ? { ...r, [field]: value } : r),
    }));
  }, []);

  const removeDeliveryRow = useCallback((id: string) => {
    setInputs(prev => ({
      ...prev,
      deliverySchedule: prev.deliverySchedule.filter(r => r.id !== id),
    }));
  }, []);

  // Payment schedule
  const addPaymentRow = useCallback(() => {
    setInputs(prev => {
      const lastMonth = prev.paymentSchedule.length > 0
        ? Math.max(...prev.paymentSchedule.map(r => r.month))
        : 0;
      return {
        ...prev,
        paymentSchedule: [...prev.paymentSchedule, { id: nextId(), month: lastMonth + 6, amount: 0 }],
      };
    });
  }, []);

  const updatePaymentRow = useCallback((id: string, field: keyof Omit<ScheduleRow, 'id'>, value: number) => {
    setInputs(prev => ({
      ...prev,
      paymentSchedule: prev.paymentSchedule.map(r => r.id === id ? { ...r, [field]: value } : r),
    }));
  }, []);

  const removePaymentRow = useCallback((id: string) => {
    setInputs(prev => ({
      ...prev,
      paymentSchedule: prev.paymentSchedule.filter(r => r.id !== id),
    }));
  }, []);

  const resetInputs = useCallback(() => {
    _idCounter = 2;
    setInputs(DEFAULT_INPUTS);
  }, []);

  return {
    inputs,
    result,
    updateField,
    updateDebtorType,
    updateEntityType,
    updateCountryRating,
    addDeliveryRow, updateDeliveryRow, removeDeliveryRow,
    addPaymentRow, updatePaymentRow, removePaymentRow,
    resetInputs,
  };
}
