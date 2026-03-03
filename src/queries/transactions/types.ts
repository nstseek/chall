export type TransactionStatus = 'inProgress' | 'completed' | 'blocked';

export interface Transaction {
  id: string;
  user: number;
  amount: number;
  currency: 'ICS' | 'GCS';
  date: string;
  status: TransactionStatus;
}
