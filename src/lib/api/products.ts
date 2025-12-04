import apiClient from './client';
import { ApiResponse, Product, PaginatedResponse } from '@/types';

export const productsApi = {
  getAll: async (params?: { category_id?: number; search?: string; page?: number; per_page?: number }) => {
    const response = await apiClient.get<ApiResponse<PaginatedResponse<Product>>>('/products', { params });
    return response.data;
  },

  getById: async (id: number) => {
    const response = await apiClient.get<ApiResponse<Product>>(`/products/${id}`);
    return response.data;
  },

  getNew: async (limit: number = 8) => {
    const response = await apiClient.get<ApiResponse<Product[]>>('/products', {
      params: { is_new: true, per_page: limit }
    });
    return response.data;
  },

  getPromotional: async (limit: number = 8) => {
    const response = await apiClient.get<ApiResponse<Product[]>>('/products', {
      params: { is_promotional: true, per_page: limit }
    });
    return response.data;
  },

  create: async (data: Partial<Product>) => {
    const response = await apiClient.post<ApiResponse<Product>>('/products', data);
    return response.data;
  },

  update: async (id: number, data: Partial<Product>) => {
    const response = await apiClient.put<ApiResponse<Product>>(`/products/${id}`, data);
    return response.data;
  },

  delete: async (id: number) => {
    const response = await apiClient.delete<ApiResponse<null>>(`/products/${id}`);
    return response.data;
  },
};

