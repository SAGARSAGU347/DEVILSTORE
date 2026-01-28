import { useParams } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { ProductGrid } from '@/components/products/ProductGrid';
import { useProducts } from '@/hooks/useProducts';
import { motion } from 'framer-motion';

export default function Category() {
  const { slug } = useParams<{ slug: string }>();
  const { data: products, isLoading } = useProducts({ categorySlug: slug });

  const categoryNames: Record<string, string> = {
    women: 'Women',
    men: 'Men',
    kids: 'Kids',
  };

  const categoryDescriptions: Record<string, string> = {
    women: 'Elegant essentials crafted for the modern woman',
    men: 'Refined classics designed for contemporary men',
    kids: 'Playful comfort for stylish little ones',
  };

  return (
    <Layout>
      <div className="container-custom py-8 md:py-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl mb-4">
            {categoryNames[slug || ''] || 'Collection'}
          </h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            {categoryDescriptions[slug || ''] || 'Discover our curated collection'}
          </p>
        </motion.div>

        <ProductGrid products={products || []} loading={isLoading} />
      </div>
    </Layout>
  );
}
