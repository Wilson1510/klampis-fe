import useSWR from 'swr';
import { productsApi } from '@/lib/api/products';

interface UseProductsParams {
  category_id?: number;
  search?: string;
  page?: number;
  per_page?: number;
}

export function useProducts(params?: UseProductsParams) {
  const { data, error, isLoading, mutate } = useSWR(
    ['/products', params],
    () => productsApi.getAll(params).then(res => res.data),
    {
      revalidateOnFocus: false,
    }
  );

  return {
    products: data?.data || [],
    meta: data?.meta,
    isLoading,
    isError: error,
    mutate,
  };
}

export function useProduct(id: number) {
  const { data, error, isLoading, mutate } = useSWR(
    id ? `/products/${id}` : null,
    () => productsApi.getById(id).then(res => res.data),
    {
      revalidateOnFocus: false,
    }
  );

  return {
    product: data,
    isLoading,
    isError: error,
    mutate,
  };
}

export function useNewProducts(limit: number = 8) {
  const { data, error, isLoading } = useSWR(
    `/products/new?limit=${limit}`,
    () => productsApi.getNew(limit).then(res => res.data),
    {
      revalidateOnFocus: false,
    }
  );

  return {
    products: data || [],
    isLoading,
    isError: error,
  };
}

export function usePromotionalProducts(limit: number = 8) {
  const { data, error, isLoading } = useSWR(
    `/products/promotional?limit=${limit}`,
    () => productsApi.getPromotional(limit).then(res => res.data),
    {
      revalidateOnFocus: false,
    }
  );

  return {
    products: data || [],
    isLoading,
    isError: error,
  };
}

