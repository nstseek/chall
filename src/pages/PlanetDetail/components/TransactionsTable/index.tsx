import { DataTable } from 'components/DataTable';
import { Transaction } from 'queries/transactions';
import { TransactionsTableHeader } from './components/TransactionsTableHeader';
import { TransactionRow } from './components/TransactionRow';
import { TransactionFooter } from './components/TransactionFooter';

interface TransactionsTableProps {
  transactions: Transaction[];
  exchangeRate: string;
  exchangeRateUpdatedAt?: number;
  isLoading: boolean;
  isError: boolean;
}

export const TransactionsTable = ({
  transactions,
  exchangeRate,
  exchangeRateUpdatedAt,
  isLoading,
  isError
}: TransactionsTableProps) => {

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', height: '100%', overflow: 'hidden' }}>
      <div className="flex justify-between items-end px-1">
        <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
          Current Exchange Rate: <span className="font-bold text-indigo-600 dark:text-indigo-400 animate-flashExchange" key={exchangeRate}>{exchangeRate} GCS/ICS</span>
        </div>
        {exchangeRateUpdatedAt && (
          <div className="text-xs text-gray-500 dark:text-gray-400 italic">
            Last updated: {new Date(exchangeRateUpdatedAt).toLocaleTimeString()}
          </div>
        )}
      </div>
      <DataTable
        header={<TransactionsTableHeader />}
        footer={
          transactions.length > 0 ? (
            <TransactionFooter 
              transactions={transactions} 
              exchangeRate={exchangeRate} 
            />
          ) : undefined
        }
        isLoading={isLoading}
        isError={isError}
        isEmpty={transactions.length === 0}
        emptyMessage="No visible transactions for this planetary filter."
      >
        {transactions.map(tx => (
          <TransactionRow 
            key={tx.id} 
            transaction={tx} 
            exchangeRate={exchangeRate}
          />
        ))}
      </DataTable>
    </div>
  );
};

export * from './components/TransactionsTableHeader';
export * from './components/TransactionRow';
export * from './components/TransactionFooter';
