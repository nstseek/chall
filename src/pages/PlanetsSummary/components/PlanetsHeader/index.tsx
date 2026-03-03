import { Title, Text, TextInput, Group, Flex } from '@mantine/core';
import { IconUfo, IconListDetails, IconSearch } from '@tabler/icons-react';
import { CustomFilterPopup, FilterOption } from 'components';

interface PlanetsHeaderProps {
  // Text Search
  searchQuery: string;
  onSearchChange: (query: string) => void;
  // Terrain Filter
  terrainFilter: string;
  onTerrainChange: (terrain: string) => void;
  terrainOptions: FilterOption<string>[];
  // Climate Filter
  climateFilter: string;
  onClimateChange: (climate: string) => void;
  climateOptions: FilterOption<string>[];
}

export const PlanetsHeader = ({ 
  searchQuery, onSearchChange,
  terrainFilter, onTerrainChange, terrainOptions,
  climateFilter, onClimateChange, climateOptions
}: PlanetsHeaderProps) => {
  return (
    <Group justify="space-between" align="center" mb="xl">
      <div>
        <Group gap="sm">
          <IconUfo size={32} stroke={1.5} className="text-gray-400 dark:text-gray-500" />
          <Title order={1}>Planets Summary</Title>
        </Group>
        <Group gap="xs" mt={4}>
          <IconListDetails size={16} className="text-gray-500" />
          <Text c="dimmed">Coruscant Bank Galactic Overview</Text>
        </Group>
      </div>

      <Flex 
        direction={{ base: 'column', sm: 'row' }}
        gap="md" 
        align={{ base: 'flex-end', sm: 'flex-end' }} // Align children to right side
        w={{ base: '100%', md: 'auto' }}
      >
        <Flex justify={{ base: 'flex-end', sm: 'flex-start' }} style={{ flex: 1, minWidth: '200px', width: '100%' }}>
          <CustomFilterPopup
            label="Terrain"
            value={terrainFilter}
            options={terrainOptions}
            onChange={onTerrainChange}
          />
        </Flex>
        
        <Flex justify={{ base: 'flex-end', sm: 'flex-start' }} style={{ flex: 1, minWidth: '200px', width: '100%' }}>
          <CustomFilterPopup
            label="Climate"
            value={climateFilter}
            options={climateOptions}
            onChange={onClimateChange}
          />
        </Flex>

        <TextInput
          placeholder="Search planet by name..."
          value={searchQuery}
          onChange={({ currentTarget: { value }}) => onSearchChange(value)}
          w={{ base: '100%', sm: 300 }}
          size="md"
          leftSection={<IconSearch size={16} />}
        />
      </Flex>
    </Group>
  );
};
