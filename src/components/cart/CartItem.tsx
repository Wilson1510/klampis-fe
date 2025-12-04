'use client';

import Image from 'next/image';
import { CartItem as CartItemType } from '@/types';
import { formatPrice } from '@/lib/utils/formatters';
import { QuantitySelector } from '@/components/product/QuantitySelector';
import { Trash } from '@/components/ui/Icons';
import { Button } from '@/components/ui/Button';

interface CartItemProps {
  item: CartItemType;
  onQuantityChange: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
}

export function CartItem({ item, onQuantityChange, onRemove }: CartItemProps) {
  const subtotal = item.price * item.quantity;
  const attributesText = Object.entries(item.sku.attributes)
    .map(([key, value]) => `${key}: ${value}`)
    .join(', ');

  return (
    <div className="flex gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      {/* Product Image */}
      <div className="relative w-24 h-24 shrink-0 bg-gray-100 dark:bg-gray-700 rounded-lg overflow-hidden">
        {item.product.images && item.product.images[0] ? (
          <Image
            src={item.product.images[0]}
            alt={item.product.name}
            fill
            className="object-cover"
            sizes="96px"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400 dark:text-gray-500 text-xs">
            No Image
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100 line-clamp-2">
          {item.product.name}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{attributesText}</p>
        <p className="text-lg font-bold text-primary-600 dark:text-primary-400 mt-2">
          {formatPrice(item.price)}
        </p>

        {/* Quantity and Actions */}
        <div className="flex items-center justify-between mt-3">
          <QuantitySelector
            quantity={item.quantity}
            onQuantityChange={(qty) => onQuantityChange(item.id, qty)}
            max={item.sku.stock}
          />
          
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onRemove(item.id)}
            className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-950"
          >
            <Trash className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Subtotal - Desktop */}
      <div className="hidden md:flex flex-col items-end justify-between">
        <p className="text-lg font-bold text-gray-900 dark:text-gray-100">
          {formatPrice(subtotal)}
        </p>
      </div>
    </div>
  );
}

