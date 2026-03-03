import Decimal from 'decimal.js';

interface UseCurrencyConversionArgs {
  amount: number | string | Decimal;
  currency: string;
  exchangeRate: string;
}

export const useCurrencyConversion = ({ amount, currency, exchangeRate }: UseCurrencyConversionArgs) => {
  const rate = new Decimal(exchangeRate || "1");
  const absoluteAmount = new Decimal(amount).abs(); // Absolute value requested by user

  let convertedAmount: Decimal;
  let opposingCurrency: 'ICS' | 'GCS';

  if (currency === 'ICS') {
    convertedAmount = absoluteAmount.mul(rate);
    opposingCurrency = 'GCS';
  } else {
    // If original is GCS, divide by the rate to get ICS
    convertedAmount = absoluteAmount.div(rate);
    opposingCurrency = 'ICS';
  }

  return {
    absoluteAmount,
    convertedAmount,
    opposingCurrency
  };
};
