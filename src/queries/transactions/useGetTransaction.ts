import { useQuery } from '@tanstack/react-query';
import { fetchTransaction } from './api';
import { transactionKeys } from './keys';


export const useGetTransaction = (id: string) => {
  return useQuery({
    queryKey: transactionKeys.detail(id),
    queryFn: () => fetchTransaction(id),
    enabled: !!id,
  });
};
