import { apiClient } from '../../api/client';
import { Transaction } from './types';

export const fetchTransactions = async (): Promise<Transaction[]> => {
  const { data } = await apiClient.get<{ transactions: Transaction[] }>('/transactions');
  return data.transactions;
};

export const fetchTransaction = async (id: string): Promise<Transaction> => {
  const { data } = await apiClient.get<Transaction>(`/transactions/${id}`);
  return data;
};

export const fetchTransactionsByUser = async (userId: string): Promise<Transaction[]> => {
  const { data } = await apiClient.get<{ transactions: Transaction[] }>(`/transactions/user/${userId}`);
  return data.transactions;
};

export const fetchTransactionsByUsers = async (userIds: string[]): Promise<Transaction[]> => {
  const idsParam = encodeURIComponent(JSON.stringify(userIds));
  const { data } = await apiClient.get<{ transactions: Transaction[] }>(`/transactions/users/${idsParam}`);
  return data.transactions;
};

export const updateTransactionsBatch = async (transactions: Transaction[]): Promise<{ message: string, transactions: Transaction[] }> => {
  const { data } = await apiClient.put('/transactions/update-batch', { transactions });
  return data;
};
