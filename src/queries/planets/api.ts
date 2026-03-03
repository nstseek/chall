import { apiClient } from '../../api/client';
import { Planet } from './types';

export const fetchPlanets = async (): Promise<Planet[]> => {
  const { data } = await apiClient.get<{ planets: Planet[] }>('/planets');
  return data.planets;
};

export const fetchPlanet = async (id: string): Promise<Planet> => {
  const { data } = await apiClient.get<{ planet: Planet }>(`/planets/${id}`);
  return data.planet;
};
