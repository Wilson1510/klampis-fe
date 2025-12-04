'use client';

import { Plus, Minus } from '@/components/ui/Icons';
import { Button } from '@/components/ui/Button';

interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  max?: number;
  min?: number;
}

export function QuantitySelector({
  quantity,
  onQuantityChange,
  max = 99,
  min = 1,
}: QuantitySelectorProps) {
  const handleIncrement = () => {
    if (quantity < max) {
      onQuantityChange(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > min) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value, 10);
    if (!isNaN(value) && value >= min && value <= max) {
      onQuantityChange(value);
    }
  };

  return (
    <div className="flex items-center space-x-3">
      <Button
        variant="outline"
        size="sm"
        onClick={handleDecrement}
        disabled={quantity <= min}
        className="w-10 h-10 p-0"
      >
        <Minus className="w-4 h-4" />
      </Button>
      
      <input
        type="number"
        value={quantity}
        onChange={handleInputChange}
        min={min}
        max={max}
        className="w-16 text-center border border-gray-300 dark:border-gray-600 rounded-lg py-2 focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
      />
      
      <Button
        variant="outline"
        size="sm"
        onClick={handleIncrement}
        disabled={quantity >= max}
        className="w-10 h-10 p-0"
      >
        <Plus className="w-4 h-4" />
      </Button>
    </div>
  );
}

