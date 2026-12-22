import axios from 'axios';

export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL || '/api/v1' });
export async function getCatalog(path, params) {
  const response = await api.get(path, { params });
  return response.data.data;
}
