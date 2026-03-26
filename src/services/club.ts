import { request } from 'umi';

export const getClubs = async () => request('/api/clubs');
export const createClub = async (data: any) =>
  request('/api/clubs', { method: 'POST', data });
export const deleteClub = async (id: string) =>
  request(`/api/clubs/${id}`, { method: 'DELETE' });
