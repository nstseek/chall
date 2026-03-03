import { useState } from 'react';
import { Transaction, useUpdateTransactionsBatch } from 'queries/transactions';

export const useBlockTransactions = () => {
  const [isBlocking, setIsBlocking] = useState(false);
  const updateBatch = useUpdateTransactionsBatch();

  const blockAllInProgress = (transactions: Transaction[]) => {
    // Only capture transactions that are currently 'inProgress'
    const targetTransactions = transactions.filter(tx => tx.status === 'inProgress');
    
    if (targetTransactions.length === 0) return;

    setIsBlocking(true);

    const batchPayload = targetTransactions.map(tx => ({ 
      ...tx, 
      status: 'blocked' as const 
    }));

    updateBatch.mutate(batchPayload, {
      onSettled: () => setIsBlocking(false)
    });
  };

  return {
    blockAllInProgress,
    isBlocking
  };
};
