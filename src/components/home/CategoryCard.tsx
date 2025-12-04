import Link from 'next/link';
import Image from 'next/image';
import { Category } from '@/types';

interface CategoryCardProps {
  category: Category;
}

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/category/${category.id}`}
      className="group flex flex-col items-center p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition"
    >
      <div className="relative w-20 h-20 md:w-24 md:h-24 mb-3 rounded-full overflow-hidden bg-gray-100 dark:bg-gray-700">
        {category.image ? (
          <Image
            src={category.image}
            alt={category.name}
            fill
            className="object-cover group-hover:scale-110 transition"
            sizes="96px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 font-bold text-2xl">
            {category.name.charAt(0)}
          </div>
        )}
      </div>
      <span className="text-sm md:text-base font-medium text-gray-900 dark:text-gray-100 text-center group-hover:text-primary-600 dark:group-hover:text-primary-400 transition">
        {category.name}
      </span>
    </Link>
  );
}

