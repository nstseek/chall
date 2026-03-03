export const planetKeys = {
  all: ['planets'] as const,
  lists: () => [...planetKeys.all, 'list'] as const,
  list: (filters: string) => [...planetKeys.lists(), { filters }] as const,
  details: () => [...planetKeys.all, 'detail'] as const,
  detail: (id: string) => [...planetKeys.details(), id] as const,
};
