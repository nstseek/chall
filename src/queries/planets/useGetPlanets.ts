import { useQuery } from '@tanstack/react-query';
import { fetchPlanets } from './api';
import { planetKeys } from './keys';


export const useGetPlanets = () => {
  return useQuery({
    queryKey: planetKeys.lists(),
    queryFn: fetchPlanets,
  });
};
