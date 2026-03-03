import { Planet } from 'queries/planets';
import { 
  PlanetsTableHeader, 
  PlanetsTableRow 
} from './components';
import { DataTable } from 'components/DataTable';

interface PlanetsTableProps {
  planets: Planet[];
  isLoading: boolean;
  isError: boolean;
  searchQuery: string;
}

export const PlanetsTable = ({ planets, isLoading, isError, searchQuery }: PlanetsTableProps) => {
  return (
    <DataTable 
      header={<PlanetsTableHeader />}
      isLoading={isLoading}
      isError={isError}
      isEmpty={planets.length === 0}
      emptyMessage={`No planetary records found matching "${searchQuery}"`}
    >
      {planets.map((planet) => (
        <PlanetsTableRow key={planet.id} planet={planet} />
      ))}
    </DataTable>
  );
};
