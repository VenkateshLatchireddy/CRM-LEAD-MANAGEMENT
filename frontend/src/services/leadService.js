import apiClient from './apiClient';
import { getTokenFromStorage } from './authService';
export async function listLeads() {
  const token = getTokenFromStorage();
  return (await apiClient(token).get('/api/leads')).data;
}
