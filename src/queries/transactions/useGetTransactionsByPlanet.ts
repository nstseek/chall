import { useMemo } from 'react';
import { useGetUsersByPlanet } from '../users/useGetUsersByPlanet';
import { useGetTransactionsByUsers } from './useGetTransactionsByUsers';

export const useGetTransactionsByPlanet = (planetId: string) => {
  const usersQuery = useGetUsersByPlanet(planetId);

  const userIds = useMemo(() => {
    return usersQuery.data?.map(user => user.id) || [];
  }, [usersQuery.data]);

  const transactionsQuery = useGetTransactionsByUsers(userIds);

  console.log({ usersQuery, transactionsQuery, userIds })

  // If a planet has 0 residents, React Query will skip the chained request (enabled: false), 
  // so we must safely handle the terminal state of the loading boolean here.
  const isLoading = usersQuery.isLoading || (userIds.length > 0 && transactionsQuery.isLoading) || (!usersQuery.data && usersQuery.isSuccess);

  return {
    transactions: (usersQuery.data && usersQuery.data.length === 0) ? [] : transactionsQuery.data,
    isLoading,
    isError: usersQuery.isError || transactionsQuery.isError,
    refetch: () => {
      usersQuery.refetch();
      if (userIds.length > 0) {
        transactionsQuery.refetch();
      }
    }
  };
};
