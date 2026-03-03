import { useQuery } from '@tanstack/react-query';
import { fetchPlanet } from './api';
import { planetKeys } from './keys';


export const useGetPlanet = (id: string) => {
  return useQuery({
    queryKey: planetKeys.detail(id),
    queryFn: () => fetchPlanet(id),
    enabled: !!id,
  });
};
