import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Layout } from '@/components/layout/Layout';
import { RootState } from '@/store';
import { removeFromWishlist } from '@/store/wishlistSlice';
import { addToCart, setCartOpen } from '@/store/cartSlice';
import { motion } from 'framer-motion';
import { Heart, X, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Wishlist() {
  const dispatch = useDispatch();
  const { items } = useSelector((state: RootState) => state.wishlist);

  const handleAddToCart = (item: typeof items[0]) => {
    dispatch(
      addToCart({
        productId: item.productId,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: 1,
      })
    );
    dispatch(removeFromWishlist(item.productId));
    dispatch(setCartOpen(true));
  };

  if (items.length === 0) {
    return (
      <Layout>
        <div className="container-custom py-16 text-center">
          <Heart className="h-20 w-20 mx-auto text-muted-foreground/30 mb-6" />
          <h1 className="font-display text-3xl mb-4">Your wishlist is empty</h1>
          <p className="text-muted-foreground mb-8">
            Save your favorite items for later
          </p>
          <Link to="/shop" className="btn-hero inline-flex">
            Start Shopping
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container-custom py-8 md:py-12">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-3xl md:text-4xl mb-8"
        >
          Wishlist ({items.length})
        </motion.h1>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <button
                onClick={() => dispatch(removeFromWishlist(item.productId))}
                className="absolute top-3 right-3 z-10 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-colors"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="aspect-product bg-muted rounded-lg overflow-hidden mb-4">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="font-display text-4xl text-muted-foreground/20">LUXE</span>
                  </div>
                )}
              </div>

              <h3 className="font-medium text-sm mb-1 truncate">{item.name}</h3>
              <p className="font-medium mb-3">₹{item.price.toLocaleString()}</p>

              <Button
                onClick={() => handleAddToCart(item)}
                className="w-full"
                size="sm"
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                Add to Bag
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
