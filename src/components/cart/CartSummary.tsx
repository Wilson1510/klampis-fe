import { formatPrice } from '@/lib/utils/formatters';
import { Button } from '@/components/ui/Button';

interface CartSummaryProps {
  subtotal: number;
  onCheckout: () => void;
}

export function CartSummary({ subtotal, onCheckout }: CartSummaryProps) {
  const shippingCost = 0; // Free shipping for now
  const total = subtotal + shippingCost;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 sticky top-24">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">Ringkasan Belanja</h2>
      
      <div className="space-y-3 mb-4">
        <div className="flex justify-between text-gray-600 dark:text-gray-400">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        <div className="flex justify-between text-gray-600 dark:text-gray-400">
          <span>Ongkos Kirim</span>
          <span>{shippingCost === 0 ? 'Gratis' : formatPrice(shippingCost)}</span>
        </div>
        <div className="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between text-lg font-bold text-gray-900 dark:text-gray-100">
          <span>Total</span>
          <span className="text-primary-600 dark:text-primary-400">{formatPrice(total)}</span>
        </div>
      </div>

      <Button
        onClick={onCheckout}
        className="w-full"
        size="lg"
      >
        Lanjut ke Checkout
      </Button>
    </div>
  );
}

