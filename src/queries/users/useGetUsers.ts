import { useQuery } from '@tanstack/react-query';
import { fetchUsers } from './api';
import { userKeys } from './keys';


export const useGetUsers = () => {
  return useQuery({
    queryKey: userKeys.lists(),
    queryFn: fetchUsers,
  });
};
