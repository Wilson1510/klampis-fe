import apiClient from './client';
import { ApiResponse, Cart, CartItem } from '@/types';

export const cartApi = {
  getCart: async () => {
    const response = await apiClient.get<ApiResponse<Cart>>('/cart');
    return response.data;
  },

  addItem: async (data: { sku_id: number; quantity: number }) => {
    const response = await apiClient.post<ApiResponse<CartItem>>('/cart', data);
    return response.data;
  },

  updateItem: async (itemId: number, data: { quantity: number }) => {
    const response = await apiClient.put<ApiResponse<CartItem>>(`/cart/${itemId}`, data);
    return response.data;
  },

  removeItem: async (itemId: number) => {
    const response = await apiClient.delete<ApiResponse<null>>(`/cart/${itemId}`);
    return response.data;
  },
};

