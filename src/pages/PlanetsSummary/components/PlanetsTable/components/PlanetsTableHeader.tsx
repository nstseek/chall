import { Table } from '@mantine/core';

export const PlanetsTableHeader = () => (
  <Table.Tr>
    <Table.Th>Name</Table.Th>
    <Table.Th>Climate</Table.Th>
    <Table.Th>Terrain</Table.Th>
    <Table.Th>Population</Table.Th>
    <Table.Th>Local Residents</Table.Th>
    <Table.Th ta="right">Actions</Table.Th>
  </Table.Tr>
);
