import { Table } from '@mantine/core';
import { Transaction } from 'queries/transactions';
import { useTransactionTotals } from 'hooks';
import { formatCurrency } from 'utils';

interface TransactionFooterProps {
  transactions: Transaction[];
  exchangeRate: string;
}

export const TransactionFooter = ({ transactions, exchangeRate }: TransactionFooterProps) => {
  const { totalIcs, totalGcs } = useTransactionTotals(transactions, exchangeRate);

  // The footer row represents the live sum of all data, so it should be visually distinct
  // Support Mantine's auto dark scheme with tailwind dark: modifiers
  return (
    <Table.Tfoot>
      <Table.Tr className="bg-gray-50 dark:bg-gray-800 border-t-2 border-gray-200 dark:border-gray-700">
        <Table.Th colSpan={3} className="text-right uppercase tracking-wider text-xs text-gray-600 dark:text-gray-300">
          Total Sum:
        </Table.Th>
        <Table.Th 
          key={`ics-${exchangeRate}`}
          className="font-bold text-blue-600 dark:text-blue-400 border-x border-gray-200 dark:border-gray-700 animate-flashExchange"
        >
          {formatCurrency(totalIcs)} ICS
        </Table.Th>
        <Table.Th 
          key={`gcs-${exchangeRate}`}
          className="font-bold text-indigo-600 dark:text-indigo-400 border-r border-gray-200 dark:border-gray-700 animate-flashExchange"
        >
          {formatCurrency(totalGcs)} GCS
        </Table.Th>
        <Table.Th></Table.Th>
      </Table.Tr>
    </Table.Tfoot>
  );
};
