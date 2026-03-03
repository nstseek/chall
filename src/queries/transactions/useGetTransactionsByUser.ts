import { useQuery } from '@tanstack/react-query';
import { fetchTransactionsByUser } from './api';
import { transactionKeys } from './keys';


export const useGetTransactionsByUser = (userId: string) => {
  return useQuery({
    queryKey: transactionKeys.byUser(userId),
    queryFn: () => fetchTransactionsByUser(userId),
    enabled: !!userId,
  });
};
