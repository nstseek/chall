import { useQuery } from '@tanstack/react-query';
import { fetchUsersByPlanet } from './api';
import { userKeys } from './keys';


export const useGetUsersByPlanet = (planetId: string) => {
  return useQuery({
    queryKey: userKeys.byPlanet(planetId),
    queryFn: () => fetchUsersByPlanet(planetId),
    enabled: !!planetId,
  });
};
