import { notFound } from 'next/navigation';
import { getCategoryBySlug, getAllCategorySlugs } from '@/data/categories';
import { getProductsByCategory } from '@/data/products';
import CategoryPageClient from './CategoryPageClient';

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllCategorySlugs();
  return slugs.map((category) => ({ category }));
}

export async function generateMetadata({ params }: CategoryPageProps) {
  const { category } = await params;
  const categoryData = getCategoryBySlug(category);

  if (!categoryData) {
    return {
      title: 'Category Not Found',
    };
  }

  return {
    title: `${categoryData.name} | MINIMAL`,
    description: categoryData.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const categoryData = getCategoryBySlug(category);

  if (!categoryData) {
    notFound();
  }

  const products = getProductsByCategory(category);

  return <CategoryPageClient category={categoryData} products={products} />;
}
