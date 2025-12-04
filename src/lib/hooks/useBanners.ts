import useSWR from 'swr';
import { bannersApi } from '@/lib/api/banners';

export function useBanners() {
  const { data, error, isLoading } = useSWR(
    '/banners',
    () => bannersApi.getAll().then(res => res.data),
    {
      revalidateOnFocus: false,
    }
  );

  return {
    banners: data || [],
    isLoading,
    isError: error,
  };
}

