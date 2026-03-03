import { Skeleton } from '@mantine/core';

export const DataTableLoading = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
    {[...Array(5)].map((_, i) => <Skeleton key={i} height={50} radius="sm" />)}
  </div>
);
