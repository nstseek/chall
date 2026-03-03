import { useQuery } from '@tanstack/react-query';
import { fetchUser } from './api';
import { userKeys } from './keys';


export const useGetUser = (id: string) => {
  return useQuery({
    queryKey: userKeys.detail(id),
    queryFn: () => fetchUser(id),
    enabled: !!id,
  });
};
