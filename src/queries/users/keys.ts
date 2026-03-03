export const userKeys = {
  all: ['users'] as const,
  lists: () => [...userKeys.all, 'list'] as const,
  list: (filters: string) => [...userKeys.lists(), { filters }] as const,
  details: () => [...userKeys.all, 'detail'] as const,
  detail: (id: string) => [...userKeys.details(), id] as const,
  byPlanets: () => [...userKeys.all, 'byPlanet'] as const,
  byPlanet: (planetId: string) => [...userKeys.byPlanets(), planetId] as const,
};
