import useSWR from 'swr';
import { categoriesApi } from '@/lib/api/categories';

export function useCategories() {
  const { data, error, isLoading, mutate } = useSWR(
    '/categories',
    () => categoriesApi.getAll().then(res => res.data),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    }
  );

  return {
    categories: data || [],
    isLoading,
    isError: error,
    mutate,
  };
}

export function useCategory(id: number) {
  const { data, error, isLoading, mutate } = useSWR(
    id ? `/categories/${id}` : null,
    () => categoriesApi.getById(id).then(res => res.data),
    {
      revalidateOnFocus: false,
    }
  );

  return {
    category: data,
    isLoading,
    isError: error,
    mutate,
  };
}

