import { useQuery } from '@tanstack/react-query';
import { fetchTransactionsByUsers } from './api';
import { transactionKeys } from './keys';


export const useGetTransactionsByUsers = (userIds: string[]) => {
  return useQuery({
    queryKey: transactionKeys.byMultipleUsers(userIds),
    queryFn: () => fetchTransactionsByUsers(userIds),
    enabled: userIds.length > 0,
  });
};
