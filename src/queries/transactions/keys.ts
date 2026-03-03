export const transactionKeys = {
  all: ['transactions'] as const,
  lists: () => [...transactionKeys.all, 'list'] as const,
  list: (filters: string) => [...transactionKeys.lists(), { filters }] as const,
  details: () => [...transactionKeys.all, 'detail'] as const,
  detail: (id: string) => [...transactionKeys.details(), id] as const,
  byUsers: () => [...transactionKeys.all, 'byUser'] as const,
  byUser: (userId: string) => [...transactionKeys.byUsers(), userId] as const,
  byMultipleUsers: (userIds: string[]) => [...transactionKeys.byUsers(), userIds.join(',')] as const,
};
