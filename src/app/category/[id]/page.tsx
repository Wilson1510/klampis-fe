import { Metadata } from 'next';
import { CategoryPageContent } from './CategoryPageContent';

interface CategoryPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { id } = await params;
  
  return {
    title: `Kategori - TokoKu`,
    description: `Browse products in category ${id}`,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { id } = await params;
  
  return <CategoryPageContent categoryId={parseInt(id)} />;
}

