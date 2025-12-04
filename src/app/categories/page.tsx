'use client';

import { CategoryCard } from '@/components/home/CategoryCard';
import { useCategories } from '@/lib/hooks/useCategories';
import { Skeleton } from '@/components/ui/LoadingSkeleton';

export default function CategoriesPage() {
  const { categories, isLoading } = useCategories();

  // Group categories by parent
  const topCategories = categories.filter(cat => !cat.parent_id);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Semua Kategori</h1>

      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center">
              <Skeleton className="w-24 h-24 rounded-full mb-3" />
              <Skeleton className="h-4 w-20" />
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-12">
          {topCategories.map((category) => {
            const subcategories = categories.filter(cat => cat.parent_id === category.id);
            
            return (
              <section key={category.id}>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">{category.name}</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                  <CategoryCard category={category} />
                  {subcategories.map((subcat) => (
                    <CategoryCard key={subcat.id} category={subcat} />
                  ))}
                </div>
              </section>
            );
          })}

          {topCategories.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">Belum ada kategori</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

