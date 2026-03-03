import { apiClient } from '../../api/client';

export const fetchExchangeRate = async (): Promise<string> => {
  const { data } = await apiClient.get<{ rate: string }>('/exchange-rate');
  return data.rate;
};
