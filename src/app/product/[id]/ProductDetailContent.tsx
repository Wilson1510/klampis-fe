'use client';

import { useState, useCallback } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Button } from '@/components/ui/Button';
import { SKUSelector } from '@/components/product/SKUSelector';
import { QuantitySelector } from '@/components/product/QuantitySelector';
import { useProduct } from '@/lib/hooks/useProducts';
import { useCartStore } from '@/lib/stores/cartStore';
import { formatPrice, calculateDiscount } from '@/lib/utils/formatters';
import { SKU } from '@/types';

interface ProductDetailContentProps {
  productId: number;
}

export function ProductDetailContent({ productId }: ProductDetailContentProps) {
  const router = useRouter();
  const { product, isLoading } = useProduct(productId);
  const addItem = useCartStore((state) => state.addItem);

  const [selectedSKU, setSelectedSKU] = useState<SKU | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const handleSKUSelect = useCallback((sku: SKU) => {
    setSelectedSKU(sku);
  }, []);

  const handleAddToCart = () => {
    if (!product || !selectedSKU) return;

    addItem(product, selectedSKU, quantity);
    
    // Show success message (you could use a toast library)
    alert('Produk berhasil ditambahkan ke keranjang!');
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-8">
          <div className="h-6 bg-gray-200 rounded w-1/3" />
          <div className="grid md:grid-cols-2 gap-8">
            <div className="aspect-square bg-gray-200 rounded-lg" />
            <div className="space-y-4">
              <div className="h-8 bg-gray-200 rounded w-3/4" />
              <div className="h-6 bg-gray-200 rounded w-1/2" />
              <div className="h-24 bg-gray-200 rounded" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-gray-500">Produk tidak ditemukan</p>
      </div>
    );
  }

  const displayPrice = product.discount_percentage
    ? calculateDiscount(product.base_price, product.discount_percentage)
    : product.base_price;

  const hasDiscount = product.discount_percentage && product.discount_percentage > 0;
  const images = product.images && product.images.length > 0 ? product.images : [];

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Breadcrumb */}
      <Breadcrumb
        items={[
          { label: product.category?.name || 'Kategori', href: `/category/${product.category_id}` },
          { label: product.name },
        ]}
      />

      {/* Product Details */}
      <div className="grid md:grid-cols-2 gap-8 bg-white rounded-lg shadow-md p-6">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative aspect-square bg-gray-100 rounded-lg overflow-hidden">
            {images.length > 0 ? (
              <Image
                src={images[selectedImageIndex]}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                No Image Available
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={`relative w-20 h-20 shrink-0 rounded-lg overflow-hidden border-2 transition ${
                    index === selectedImageIndex ? 'border-primary-600' : 'border-transparent'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.name} ${index + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
            
            <div className="flex items-baseline gap-3">
              {hasDiscount && (
                <span className="text-xl text-gray-500 line-through">
                  {formatPrice(product.base_price)}
                </span>
              )}
              <span className="text-3xl font-bold text-primary-600">
                {formatPrice(displayPrice)}
              </span>
              {hasDiscount && (
                <span className="bg-red-500 text-white text-sm font-bold px-2 py-1 rounded">
                  -{product.discount_percentage}%
                </span>
              )}
            </div>
          </div>

          {/* SKU Selection */}
          {product.skus && product.skus.length > 0 && (
            <SKUSelector skus={product.skus} onSelect={handleSKUSelect} />
          )}

          {/* Quantity */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Jumlah
            </label>
            <QuantitySelector
              quantity={quantity}
              onQuantityChange={setQuantity}
              max={selectedSKU?.stock || 99}
            />
          </div>

          {/* Add to Cart */}
          <div className="space-y-3">
            <Button
              onClick={handleAddToCart}
              disabled={!selectedSKU || selectedSKU.stock === 0}
              className="w-full"
              size="lg"
            >
              {selectedSKU?.stock === 0 ? 'Stok Habis' : 'Tambah ke Keranjang'}
            </Button>
            <Button
              variant="outline"
              onClick={() => router.push('/cart')}
              className="w-full"
              size="lg"
            >
              Lihat Keranjang
            </Button>
          </div>

          {/* Description */}
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-2">Deskripsi Produk</h2>
            <p className="text-gray-600 whitespace-pre-line">{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

