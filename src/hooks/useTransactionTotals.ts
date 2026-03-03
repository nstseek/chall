import { useMemo } from 'react';
import Decimal from 'decimal.js';
import { Transaction } from 'queries/transactions';

export const useTransactionTotals = (transactions: Transaction[], exchangeRate: string) => {
  return useMemo(() => {
    let totalIcs = new Decimal(0);
    let totalGcs = new Decimal(0);

    transactions.forEach((tx) => {
      // Using absolute value (no subtraction of negative transactions)
      const absAmount = new Decimal(tx.amount).abs();
      
      const rate = new Decimal(exchangeRate || "1");

      if (tx.currency === 'ICS') {
        const convertedGcs = absAmount.mul(rate);
        totalIcs = totalIcs.plus(absAmount);
        totalGcs = totalGcs.plus(convertedGcs);
      } else {
        const convertedIcs = absAmount.div(rate);
        totalGcs = totalGcs.plus(absAmount);
        totalIcs = totalIcs.plus(convertedIcs);
      }
    });

    return { totalIcs, totalGcs };
  }, [transactions, exchangeRate]);
};
