import { useQuery } from '@tanstack/react-query';
import { fetchTransactions } from './api';
import { transactionKeys } from './keys';


export const useGetTransactions = () => {
  return useQuery({
    queryKey: transactionKeys.lists(),
    queryFn: fetchTransactions,
  });
};
