import apiClient from './client';
import { ApiResponse, Banner } from '@/types';

export const bannersApi = {
  getAll: async () => {
    const response = await apiClient.get<ApiResponse<Banner[]>>('/banners');
    return response.data;
  },
};

