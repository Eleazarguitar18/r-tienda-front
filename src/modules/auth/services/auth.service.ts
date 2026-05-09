import apiClient from '../../../config/api';
import { AuthResponse } from '../types/auth.types';

export const authService = {
  login: async (credentials: any): Promise<AuthResponse> => {
    return apiClient.post<any, AuthResponse>('/auth/login', credentials);
  }
};
