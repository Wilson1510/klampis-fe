'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/lib/stores/cartStore';
import { useAuthStore } from '@/lib/stores/authStore';
import { formatPrice } from '@/lib/utils/formatters';
import { ordersApi } from '@/lib/api/orders';

const checkoutSchema = z.object({
  name: z.string().min(3, 'Nama minimal 3 karakter'),
  address: z.string().min(10, 'Alamat minimal 10 karakter'),
  city: z.string().min(3, 'Kota minimal 3 karakter'),
  postal_code: z.string().min(5, 'Kode pos minimal 5 karakter'),
  phone: z.string().min(10, 'Nomor telepon minimal 10 digit'),
  payment_method: z.enum(['transfer', 'cod', 'ewallet'], {
    required_error: 'Pilih metode pembayaran',
  }),
});

type CheckoutFormData = z.infer<typeof checkoutSchema>;

export default function CheckoutPage() {
  const router = useRouter();
  const items = useCartStore((state) => state.items);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const clearCart = useCartStore((state) => state.clearCart);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
  });

  // Redirect if not authenticated
  if (typeof window !== 'undefined' && !isAuthenticated) {
    router.push('/login?redirect=/checkout');
    return null;
  }

  // Redirect if cart is empty
  if (items.length === 0) {
    if (typeof window !== 'undefined') {
      router.push('/cart');
    }
    return null;
  }

  const subtotal = getSubtotal();
  const shippingCost = 0;
  const total = subtotal + shippingCost;

  const onSubmit = async (data: CheckoutFormData) => {
    setIsSubmitting(true);
    setError(null);

    try {
      const orderData = {
        shipping_address: {
          name: data.name,
          address: data.address,
          city: data.city,
          postal_code: data.postal_code,
          phone: data.phone,
        },
        payment_method: data.payment_method,
      };

      await ordersApi.create(orderData);
      
      // Clear cart and redirect to success page
      clearCart();
      router.push('/order-success');
    } catch (err: unknown) {
      setError('Terjadi kesalahan saat memproses pesanan. Silakan coba lagi.');
      console.error('Checkout error:', err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Address */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Alamat Pengiriman</h2>
              <div className="space-y-4">
                <Input
                  label="Nama Lengkap"
                  {...register('name')}
                  error={errors.name?.message}
                  placeholder="John Doe"
                />
                <Input
                  label="Alamat Lengkap"
                  {...register('address')}
                  error={errors.address?.message}
                  placeholder="Jl. Contoh No. 123"
                />
                <div className="grid md:grid-cols-2 gap-4">
                  <Input
                    label="Kota"
                    {...register('city')}
                    error={errors.city?.message}
                    placeholder="Jakarta"
                  />
                  <Input
                    label="Kode Pos"
                    {...register('postal_code')}
                    error={errors.postal_code?.message}
                    placeholder="12345"
                  />
                </div>
                <Input
                  label="Nomor Telepon"
                  {...register('phone')}
                  error={errors.phone?.message}
                  placeholder="08123456789"
                  type="tel"
                />
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Metode Pembayaran</h2>
              <div className="space-y-3">
                <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary-500 transition">
                  <input
                    type="radio"
                    {...register('payment_method')}
                    value="transfer"
                    className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="ml-3 text-gray-900 font-medium">Transfer Bank</span>
                </label>
                <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary-500 transition">
                  <input
                    type="radio"
                    {...register('payment_method')}
                    value="cod"
                    className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="ml-3 text-gray-900 font-medium">COD (Bayar di Tempat)</span>
                </label>
                <label className="flex items-center p-4 border-2 border-gray-200 rounded-lg cursor-pointer hover:border-primary-500 transition">
                  <input
                    type="radio"
                    {...register('payment_method')}
                    value="ewallet"
                    className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="ml-3 text-gray-900 font-medium">E-Wallet (GoPay, OVO, Dana)</span>
                </label>
              </div>
              {errors.payment_method && (
                <p className="mt-2 text-sm text-red-600">{errors.payment_method.message}</p>
              )}
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-600">{error}</p>
              </div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Ringkasan Pesanan</h2>
              
              <div className="space-y-3 mb-4 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <div className="flex-1 mr-2">
                      <p className="text-gray-900 line-clamp-1">{item.product.name}</p>
                      <p className="text-gray-600">x{item.quantity}</p>
                    </div>
                    <p className="text-gray-900 font-medium">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Ongkos Kirim</span>
                  <span>{shippingCost === 0 ? 'Gratis' : formatPrice(shippingCost)}</span>
                </div>
                <div className="border-t pt-2 flex justify-between text-lg font-bold text-gray-900">
                  <span>Total</span>
                  <span className="text-primary-600">{formatPrice(total)}</span>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full mt-6"
                size="lg"
                isLoading={isSubmitting}
              >
                Bayar Sekarang
              </Button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

