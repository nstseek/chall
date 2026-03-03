import { Table, Badge, useComputedColorScheme } from '@mantine/core';
import { Transaction } from 'queries/transactions';
import { useCurrencyConversion } from 'hooks';
import { formatCurrency } from 'utils';

interface TransactionRowProps {
  transaction: Transaction;
  exchangeRate: string;
}

export const TransactionRow = ({ transaction, exchangeRate }: TransactionRowProps) => {
  const { 
    absoluteAmount, 
    convertedAmount
  } = useCurrencyConversion({
    amount: transaction.amount,
    currency: transaction.currency,
    exchangeRate
  });

  const computedColorScheme = useComputedColorScheme('light', { getInitialValueInEffect: true });
  const badgeVariant = computedColorScheme === 'dark' ? 'light' : 'filled';

  const renderStatus = () => {
    switch(transaction.status) {
      case 'completed': return <Badge color="green" variant={badgeVariant}>Completed</Badge>;
      case 'inProgress': return <Badge color="yellow" variant={badgeVariant}>In Progress</Badge>;
      case 'blocked': return <Badge color="red" variant={badgeVariant}>Blocked</Badge>;
      default: return <Badge color="gray" variant={badgeVariant}>{transaction.status}</Badge>;
    }
  };

  return (
    <Table.Tr>
      <Table.Td className="font-mono text-xs text-gray-700 dark:text-gray-300">
        {transaction.id.slice(0, 8)}...
      </Table.Td>
      <Table.Td>{new Date(transaction.date).toLocaleString()}</Table.Td>
      
      {/* Original Currency Type */}
      <Table.Td className="font-medium text-gray-500 dark:text-gray-400">
        {transaction.currency}
      </Table.Td>
      
      {/* Amount (ICS) */}
      <Table.Td 
        key={transaction.currency === 'GCS' ? exchangeRate : 'fixed-ics'}
        className={`font-medium ${transaction.currency === 'GCS' ? 'text-blue-600 dark:text-blue-400 animate-flashExchange' : 'text-gray-900 dark:text-gray-100'}`}
      >
        {formatCurrency(transaction.currency === 'ICS' ? absoluteAmount : convertedAmount)} ICS
      </Table.Td>

      {/* Amount (GCS) */}
      <Table.Td 
        key={transaction.currency === 'ICS' ? exchangeRate : 'fixed-gcs'}
        className={`font-medium ${transaction.currency === 'ICS' ? 'text-indigo-600 dark:text-indigo-400 animate-flashExchange' : 'text-gray-900 dark:text-gray-100'}`}
      >
        {formatCurrency(transaction.currency === 'GCS' ? absoluteAmount : convertedAmount)} GCS
      </Table.Td>
      
      <Table.Td>{renderStatus()}</Table.Td>
    </Table.Tr>
  );
};
