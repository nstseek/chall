import { Container } from '@mantine/core';
import { useGetPlanets } from 'queries/planets';
import { usePlanetSearch, usePlanetFilterOptions } from 'hooks';
import { PlanetsHeader } from './components/PlanetsHeader';
import { PlanetsTable } from './components/PlanetsTable';

export const PlanetsSummary = () => {
  const { data: planets, isLoading, isError } = useGetPlanets();
  
  // 1. Generate unique filter options from the dataset
  const { terrainOptions, climateOptions } = usePlanetFilterOptions(planets);

  // 2. Consume the options via our multi-select search hook
  const { 
    searchQuery, setSearchQuery, 
    terrainFilter, setTerrainFilter,
    climateFilter, setClimateFilter,
    filteredPlanets 
  } = usePlanetSearch(planets);

  return (
    <Container size="xl" py="xl" style={{ display: 'flex', flexDirection: 'column', height: '100%', maxHeight: '100%' }}>
      <PlanetsHeader 
        searchQuery={searchQuery} 
        onSearchChange={setSearchQuery} 
        
        terrainFilter={terrainFilter}
        onTerrainChange={setTerrainFilter}
        terrainOptions={terrainOptions}

        climateFilter={climateFilter}
        onClimateChange={setClimateFilter}
        climateOptions={climateOptions}
      />
      <PlanetsTable 
        planets={filteredPlanets} 
        isLoading={isLoading} 
        isError={isError} 
        searchQuery={searchQuery} 
      />
    </Container>
  );
};
