import { Table, Text } from '@mantine/core';

interface DataTableEmptyProps {
  message?: string;
  colSpan?: number;
}

export const DataTableEmpty = ({ 
  message = "No records found matching your criteria", 
  colSpan = 6 
}: DataTableEmptyProps) => (
  <Table.Tr>
    <Table.Td colSpan={colSpan} ta="center" py="xl">
      <Text c="dimmed">{message}</Text>
    </Table.Td>
  </Table.Tr>
);
