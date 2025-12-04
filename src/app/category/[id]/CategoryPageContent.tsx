'use client';

import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { CategoryCard } from '@/components/home/CategoryCard';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductGridSkeleton } from '@/components/ui/LoadingSkeleton';
import { useCategory } from '@/lib/hooks/useCategories';
import { useProducts } from '@/lib/hooks/useProducts';

interface CategoryPageContentProps {
  categoryId: number;
}

export function CategoryPageContent({ categoryId }: CategoryPageContentProps) {
  const { category, isLoading: categoryLoading } = useCategory(categoryId);
  const { products, isLoading: productsLoading } = useProducts({ category_id: categoryId });

  if (categoryLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-6 bg-gray-200 rounded w-1/3" />
          <div className="h-12 bg-gray-200 rounded w-1/2" />
          <ProductGridSkeleton count={8} />
        </div>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-gray-500">Kategori tidak ditemukan</p>
      </div>
    );
  }

  const hasSubcategories = category.subcategories && category.subcategories.length > 0;

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Breadcrumb */}
      <Breadcrumb items={[{ label: category.name }]} />

      {/* Category Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{category.name}</h1>
        {category.description && (
          <p className="text-gray-600">{category.description}</p>
        )}
      </div>

      {/* Subcategories */}
      {hasSubcategories && (
        <section>
          <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
            <span className="text-primary-500 mr-2">★</span>
            Subkategori
          </h2>
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {category.subcategories!.map((subcat) => (
              <CategoryCard key={subcat.id} category={subcat} />
            ))}
          </div>
        </section>
      )}

      {/* Products */}
      <section>
        <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
          <span className="text-primary-500 mr-2">★</span>
          Produk dalam Kategori
        </h2>
        {productsLoading ? (
          <ProductGridSkeleton count={8} />
        ) : (
          <ProductGrid
            products={products}
            emptyMessage="Belum ada produk dalam kategori ini"
          />
        )}
      </section>
    </div>
  );
}

