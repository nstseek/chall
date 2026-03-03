import Decimal from 'decimal.js';
import numeral from 'numeral';

export const formatCurrency = (val: Decimal | number | string): string => {
  const numValue = new Decimal(val).toNumber();
  return numeral(numValue).format('0,0.00');
};
