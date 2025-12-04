import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import { formatPrice, calculateDiscount } from '@/lib/utils/formatters';
import { Button } from '@/components/ui/Button';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const displayPrice = product.discount_percentage
    ? calculateDiscount(product.base_price, product.discount_percentage)
    : product.base_price;

  const hasDiscount = product.discount_percentage && product.discount_percentage > 0;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-all group">
      <Link href={`/product/${product.id}`}>
        <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-700">
          {product.images && product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition"
              sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500">
              No Image
            </div>
          )}
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-2">
            {product.is_new && (
              <span className="bg-green-500 text-white text-xs font-bold px-2 py-1 rounded">
                BARU
              </span>
            )}
            {hasDiscount && (
              <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                -{product.discount_percentage}%
              </span>
            )}
          </div>
        </div>

        <div className="p-4">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 line-clamp-2 mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition">
            {product.name}
          </h3>
          
          <div className="flex flex-col gap-1">
            {hasDiscount && (
              <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                {formatPrice(product.base_price)}
              </span>
            )}
            <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
              {formatPrice(displayPrice)}
            </span>
          </div>
        </div>
      </Link>

      <div className="px-4 pb-4">
        <Button
          onClick={() => (window.location.href = `/product/${product.id}`)}
          className="w-full"
          size="sm"
        >
          Lihat Detail
        </Button>
      </div>
    </div>
  );
}

