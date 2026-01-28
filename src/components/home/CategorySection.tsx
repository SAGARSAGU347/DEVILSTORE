import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import categoryWomen from '@/assets/category-women.jpg';
import categoryMen from '@/assets/category-men.jpg';
import categoryKids from '@/assets/category-kids.jpg';

const categories = [
  {
    name: 'Women',
    slug: 'women',
    image: categoryWomen,
    description: 'Elegant essentials for her',
  },
  {
    name: 'Men',
    slug: 'men',
    image: categoryMen,
    description: 'Refined classics for him',
  },
  {
    name: 'Kids',
    slug: 'kids',
    image: categoryKids,
    description: 'Playful comfort for little ones',
  },
];

export function CategorySection() {
  return (
    <section className="section-spacing">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl mb-4">
            Shop by Category
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Explore our curated collections crafted with premium materials
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <Link
                to={`/category/${category.slug}`}
                className="category-card block"
              >
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="category-card-overlay" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-background">
                  <h3 className="font-display text-2xl md:text-3xl mb-1">
                    {category.name}
                  </h3>
                  <p className="text-sm text-background/80">
                    {category.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
