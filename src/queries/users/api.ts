import { apiClient } from '../../api/client';
import { User } from './types';

export const fetchUsers = async (): Promise<User[]> => {
  const { data } = await apiClient.get<{ users: User[] }>('/users');
  return data.users;
};

export const fetchUser = async (id: string): Promise<User> => {
  const { data } = await apiClient.get<User>(`/users/${id}`);
  return data;
};

export const fetchUsersByPlanet = async (planetId: string): Promise<User[]> => {
  const { data } = await apiClient.get<{ users: User[] }>(`/users/planet/${planetId}`);
  return data.users;
};
