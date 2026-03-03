import { Group, Title, Button, ActionIcon, Tooltip, useComputedColorScheme, Flex } from '@mantine/core';
import { useNavigate } from 'react-router-dom';
import { IconPlanet, IconReceipt2 } from '@tabler/icons-react';
import { CustomFilterPopup } from 'components';
import { CurrencyFilter } from 'hooks';

interface PlanetHeaderProps {
  planetName?: string;
  currencyFilter: CurrencyFilter;
  onCurrencyFilterChange: (val: CurrencyFilter) => void;
  onBlockAll: () => void;
  isBlocking: boolean;
}

const currencyOptions: { label: string; val: CurrencyFilter }[] = [
  { label: 'All Currencies', val: 'BOTH' },
  { label: 'Imperial Credits (ICS)', val: 'ICS' },
  { label: 'Galactic Credits (GCS)', val: 'GCS' },
];

export const PlanetHeader = ({ 
  planetName = "...", 
  currencyFilter, 
  onCurrencyFilterChange,
  onBlockAll,
  isBlocking
}: PlanetHeaderProps) => {
  const navigate = useNavigate();
  const computedColorScheme = useComputedColorScheme('light', { getInitialValueInEffect: true });

  return (
    <Group justify="space-between" align="center" mb="lg">
      <Group>
        <Tooltip label="Back to Planets">
          <ActionIcon 
            variant="light" 
            size="xl" 
            onClick={() => navigate('/planets')}
            radius="md"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
          </ActionIcon>
        </Tooltip>
        <div>
          <Group gap="sm">
            <IconPlanet size={32} stroke={1.5} className="text-gray-400 dark:text-gray-500" />
            <Title order={1}>{planetName} Records</Title>
          </Group>
          <Group gap="xs" mt={4}>
            <IconReceipt2 size={16} className="text-gray-500" />
            <div className="text-sm text-gray-500">Planetary Transaction Terminal</div>
          </Group>
        </div>
      </Group>

      <Flex 
        direction={{ base: 'column', sm: 'row' }}
        justify="flex-end" 
        align={{ base: 'flex-end', sm: 'center' }}
        gap="md"
        w={{ base: '100%', sm: 'auto' }}
      >
        <Flex justify="flex-end" w={{ base: '100%', sm: 'auto' }}>
          <CustomFilterPopup 
            value={currencyFilter} 
            options={currencyOptions}
            onChange={onCurrencyFilterChange} 
          />
        </Flex>
        <Button 
          color="red" 
          variant={computedColorScheme === 'dark' ? 'light' : 'filled'}
          onClick={onBlockAll}
          loading={isBlocking}
        >
          Block All Transactions
        </Button>
      </Flex>
    </Group>
  );
};
