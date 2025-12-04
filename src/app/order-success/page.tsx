import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function OrderSuccessPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-md mx-auto text-center">
        <div className="mb-6">
          <svg
            className="w-24 h-24 mx-auto text-green-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Pesanan Berhasil!
        </h1>
        
        <p className="text-gray-600 mb-8">
          Terima kasih telah berbelanja di TokoKu. Pesanan Anda sedang diproses dan akan segera dikirim.
        </p>

        <div className="space-y-3">
          <Link href="/">
            <Button size="lg" className="w-full">
              Kembali ke Beranda
            </Button>
          </Link>
          <Link href="/account/orders">
            <Button variant="outline" size="lg" className="w-full">
              Lihat Pesanan Saya
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

