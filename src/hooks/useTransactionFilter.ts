import { useState, useMemo } from 'react';
import { Transaction } from 'queries/transactions';

export type CurrencyFilter = 'ICS' | 'GCS' | 'BOTH';

export const useTransactionFilter = (transactions: Transaction[] | undefined) => {
  const [currencyFilter, setCurrencyFilter] = useState<CurrencyFilter>('BOTH');

  const filteredTransactions = useMemo(() => {
    if (!transactions) return [];
    if (currencyFilter === 'BOTH') return transactions;
    return transactions.filter(tx => tx.currency === currencyFilter);
  }, [transactions, currencyFilter]);

  return {
    currencyFilter,
    setCurrencyFilter,
    filteredTransactions,
  };
};
