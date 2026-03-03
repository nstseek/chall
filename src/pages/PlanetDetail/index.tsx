import { useParams } from 'react-router-dom';
import { Container, Skeleton } from '@mantine/core';

import { useGetPlanet } from 'queries/planets';
import { useGetTransactionsByPlanet } from 'queries/transactions';
import { useGetExchangeRate } from 'queries/exchangeRate';

import { useTransactionFilter, useBlockTransactions } from 'hooks';

import { PlanetHeader } from './components/PlanetHeader';
import { TransactionsTable } from './components/TransactionsTable';

// Polling interval for live exchange rate in milliseconds
const EXCHANGE_POLL_INTERVAL = 3000;

export const PlanetDetail = () => {
  const { id } = useParams<{ id: string }>();
  
  // Data Fetching
  const { data: planet, isLoading: isPlanetLoading } = useGetPlanet(id || '');
  const { transactions, isLoading: isTxLoading, isError: isTxError } = useGetTransactionsByPlanet(id || '');
  const { data: exchangeRate, dataUpdatedAt } = useGetExchangeRate(EXCHANGE_POLL_INTERVAL);

  // Custom Hooks Handling Local Business Logic
  const { currencyFilter, setCurrencyFilter, filteredTransactions } = useTransactionFilter(transactions);
  const { blockAllInProgress, isBlocking } = useBlockTransactions();

  return (
    <Container size="xl" py="xl" style={{ display: 'flex', flexDirection: 'column', height: '100%', maxHeight: '100%' }}>
      {isPlanetLoading || (isTxLoading && !planet) ? (
        <Skeleton height={50} mb="xl" radius="md" />
      ) : (
        <PlanetHeader 
          planetName={planet?.name}
          currencyFilter={currencyFilter}
          onCurrencyFilterChange={setCurrencyFilter}
          onBlockAll={() => blockAllInProgress(filteredTransactions)}
          isBlocking={isBlocking}
        />
      )}

      <TransactionsTable 
        transactions={filteredTransactions}
        exchangeRate={exchangeRate || "1"}
        exchangeRateUpdatedAt={dataUpdatedAt}
        isLoading={isTxLoading}
        isError={isTxError}
      />
    </Container>
  );
};
