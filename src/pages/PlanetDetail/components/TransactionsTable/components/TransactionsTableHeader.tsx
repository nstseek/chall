import { Table } from '@mantine/core';

export const TransactionsTableHeader = () => {
  return (
    <Table.Tr>
      <Table.Th>ID</Table.Th>
      <Table.Th>Date & Time</Table.Th>
      <Table.Th w={120}>Currency</Table.Th>
      <Table.Th>Amount (ICS)</Table.Th>
      <Table.Th>Amount (GCS)</Table.Th>
      <Table.Th>Status</Table.Th>
    </Table.Tr>
  );
};
