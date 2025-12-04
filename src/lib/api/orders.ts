import apiClient from './client';
import { ApiResponse, Order, ShippingAddress } from '@/types';

export interface CreateOrderData {
  shipping_address: ShippingAddress;
  payment_method: string;
}

export const ordersApi = {
  create: async (data: CreateOrderData) => {
    const response = await apiClient.post<ApiResponse<Order>>('/orders', data);
    return response.data;
  },

  getAll: async () => {
    const response = await apiClient.get<ApiResponse<Order[]>>('/orders');
    return response.data;
  },

  getById: async (id: number) => {
    const response = await apiClient.get<ApiResponse<Order>>(`/orders/${id}`);
    return response.data;
  },

  updateStatus: async (id: number, status: string) => {
    const response = await apiClient.put<ApiResponse<Order>>(`/orders/${id}/status`, { status });
    return response.data;
  },
};

