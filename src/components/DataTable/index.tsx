import { Table, Paper } from '@mantine/core';
import { ReactNode } from 'react';
import { DataTableError, DataTableLoading, DataTableEmpty } from './components';

interface DataTableProps {
  header: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  minWidth?: number;
  isLoading?: boolean;
  isError?: boolean;
  isEmpty?: boolean;
  emptyMessage?: string;
}

export const DataTable = ({ 
  header, 
  footer,
  children, 
  minWidth = 800,
  isLoading = false,
  isError = false,
  isEmpty = false,
  emptyMessage = "No records found matching your criteria"
}: DataTableProps) => {

  if (isError) return <DataTableError />;
  if (isLoading) return <DataTableLoading />;

  return (
    <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
      <Paper withBorder shadow="sm" radius="md" style={{ maxHeight: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <Table.ScrollContainer minWidth={minWidth} style={{ overflowY: 'auto' }}>
          <Table striped highlightOnHover withColumnBorders stickyHeader>
            <Table.Thead>
              {header}
            </Table.Thead>
            <Table.Tbody>
              {isEmpty ? (
                <DataTableEmpty message={emptyMessage} />
              ) : (
                children
              )}
            </Table.Tbody>
            {footer}
          </Table>
        </Table.ScrollContainer>
      </Paper>
    </div>
  );
};
