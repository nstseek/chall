export const exchangeRateKeys = {
  all: ['exchangeRate'] as const,
  current: () => [...exchangeRateKeys.all, 'current'] as const,
};
