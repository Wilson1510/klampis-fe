'use client';

import { BannerCarousel } from '@/components/home/BannerCarousel';
import { CategoryCard } from '@/components/home/CategoryCard';
import { ProductGrid } from '@/components/product/ProductGrid';
import { ProductGridSkeleton } from '@/components/ui/LoadingSkeleton';
import { useCategories } from '@/lib/hooks/useCategories';
import { useNewProducts, usePromotionalProducts } from '@/lib/hooks/useProducts';
import { useBanners } from '@/lib/hooks/useBanners';

export default function HomePage() {
  const { banners, isLoading: bannersLoading } = useBanners();
  const { categories, isLoading: categoriesLoading } = useCategories();
  const { products: newProducts, isLoading: newProductsLoading } = useNewProducts(8);
  const { products: promoProducts, isLoading: promoProductsLoading } = usePromotionalProducts(8);

  // Get top-level categories (no parent)
  const topCategories = categories.filter(cat => !cat.parent_id).slice(0, 8);

  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      {/* Banner Section */}
      <section>
        {bannersLoading ? (
          <div className="w-full aspect-16/6 bg-gray-200 dark:bg-gray-700 rounded-lg animate-pulse" />
        ) : (
          <BannerCarousel banners={banners} />
        )}
      </section>

      {/* Popular Categories */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
          <span className="text-yellow-500 mr-2">★</span>
          Kategori Populer
        </h2>
        {categoriesLoading ? (
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-20 h-20 md:w-24 md:h-24 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse" />
                <div className="w-16 h-4 bg-gray-200 dark:bg-gray-700 rounded mt-3 animate-pulse" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
            {topCategories.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        )}
      </section>

      {/* New Products */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
          <span className="text-green-500 mr-2">★</span>
          Produk Terbaru
        </h2>
        {newProductsLoading ? (
          <ProductGridSkeleton count={8} />
        ) : (
          <ProductGrid products={newProducts} emptyMessage="Belum ada produk terbaru" />
        )}
      </section>

      {/* Promotional Products */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6 flex items-center">
          <span className="text-red-500 mr-2">★</span>
          Produk Promo
        </h2>
        {promoProductsLoading ? (
          <ProductGridSkeleton count={8} />
        ) : (
          <ProductGrid products={promoProducts} emptyMessage="Belum ada produk promo" />
        )}
      </section>
    </div>
  );
}
