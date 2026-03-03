import { useQuery } from '@tanstack/react-query';
import { fetchExchangeRate } from './api';
import { exchangeRateKeys } from './keys';

export const useGetExchangeRate = (refetchInterval?: number) => {
  return useQuery({
    queryKey: exchangeRateKeys.current(),
    queryFn: fetchExchangeRate,
    refetchInterval,
  });
};
