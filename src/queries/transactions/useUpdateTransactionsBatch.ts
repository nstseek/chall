import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateTransactionsBatch } from './api';
import { transactionKeys } from './keys';


export const useUpdateTransactionsBatch = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateTransactionsBatch,
    onSuccess: () => {
      // Invalidate all transaction queries to ensure UI updates after batch change
      queryClient.invalidateQueries({ queryKey: transactionKeys.all });
    },
  });
};
