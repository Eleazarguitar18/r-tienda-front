import apiClient from '../../../config/api';

const ENDPOINT = '/inventario';

export const inventarioService = {
  getAll: () => apiClient.get<any, any[]>(ENDPOINT),
  getById: (id: string | number) => apiClient.get<any, any>(`${ENDPOINT}/${id}`),
  create: (data: any) => apiClient.post<any, any>(ENDPOINT, data),
  update: (id: string | number, data: any) => apiClient.put<any, any>(`${ENDPOINT}/${id}`, data),
  delete: (id: string | number) => apiClient.delete<any, void>(`${ENDPOINT}/${id}`),
};
