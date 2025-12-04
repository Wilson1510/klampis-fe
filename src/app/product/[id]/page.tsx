import { Metadata } from 'next';
import { ProductDetailContent } from './ProductDetailContent';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  
  // In a real app, you would fetch the product data here for SEO
  return {
    title: `Product ${id} - TokoKu`,
    description: `View details for product ${id}`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  
  return <ProductDetailContent productId={parseInt(id)} />;
}

