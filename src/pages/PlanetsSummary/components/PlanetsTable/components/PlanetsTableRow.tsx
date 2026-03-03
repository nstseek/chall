import { Table, Badge, Button } from '@mantine/core';
import numeral from 'numeral';
import { useNavigate } from 'react-router-dom';
import { Planet } from 'queries/planets';

interface PlanetsTableRowProps {
  planet: Planet;
}

export const PlanetsTableRow = ({ 
  planet: { id, name, climate, terrain, population, residents } 
}: PlanetsTableRowProps) => {
  const navigate = useNavigate();

  return (
    <Table.Tr 
      onClick={() => navigate(`/planets/${id}`)}
      style={{ cursor: 'pointer' }}
    >
      <Table.Td fw={500}>{name}</Table.Td>
      <Table.Td style={{ textTransform: 'capitalize' }}>{climate}</Table.Td>
      <Table.Td style={{ textTransform: 'capitalize' }}>{terrain}</Table.Td>
      <Table.Td>
        {population === 'unknown' 
          ? 'Unknown' 
          : numeral(population).format('0,0')}
      </Table.Td>
      <Table.Td>
        <Badge color={residents.length > 0 ? 'blue' : 'gray'} variant="light">
          {residents.length} Clients
        </Badge>
      </Table.Td>
      <Table.Td ta="right">
        <Button 
          variant="light" 
          size="xs"
          onClick={(e) => {
            e.stopPropagation();
            navigate(`/planets/${id}`);
          }}
        >
          View Details
        </Button>
      </Table.Td>
    </Table.Tr>
  );
};
