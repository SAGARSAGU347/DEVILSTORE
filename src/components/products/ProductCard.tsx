import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, setCartOpen } from '@/store/cartSlice';
import { addToWishlist, removeFromWishlist } from '@/store/wishlistSlice';
import { RootState } from '@/store';

interface ProductCardProps {
  id: string;
  name: string;
  slug: string;
  price: number;
  compareAtPrice?: number | null;
  images: string[];
  brand?: string | null;
  isNew?: boolean;
}

export function ProductCard({
  id,
  name,
  slug,
  price,
  compareAtPrice,
  images,
  brand,
  isNew,
}: ProductCardProps) {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const isInWishlist = wishlistItems.some(item => item.productId === id);

  const discount = compareAtPrice
    ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
    : null;

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isInWishlist) {
      dispatch(removeFromWishlist(id));
    } else {
      dispatch(
        addToWishlist({
          id: `wishlist-${id}`,
          productId: id,
          name,
          price,
          image: images[0] || '',
        })
      );
    }
  };

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    dispatch(
      addToCart({
        productId: id,
        name,
        price,
        image: images[0] || '',
        quantity: 1,
      })
    );
    dispatch(setCartOpen(true));
  };

  return (
    <Link to={`/product/${slug}`} className="product-card block">
      <div className="relative overflow-hidden">
        {/* Badges */}
        {isNew && <span className="badge-new">New</span>}
        {discount && !isNew && <span className="badge-sale">-{discount}%</span>}

        {/* Wishlist button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 z-10 p-2 bg-background/80 backdrop-blur-sm rounded-full transition-all hover:bg-background hover:scale-110"
        >
          <Heart
            className={`h-4 w-4 transition-colors ${
              isInWishlist ? 'fill-primary text-primary' : 'text-foreground'
            }`}
          />
        </button>

        {/* Image */}
        <div className="aspect-product bg-muted overflow-hidden">
          {images[0] ? (
            <img
              src={images[0]}
              alt={name}
              className="product-card-image"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <span className="font-display text-4xl opacity-20">LUXE</span>
            </div>
          )}
        </div>

        {/* Quick add overlay */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileHover={{ opacity: 1, y: 0 }}
          className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100"
        >
          <button
            onClick={handleQuickAdd}
            className="w-full py-3 bg-foreground text-background text-sm font-medium uppercase tracking-wide hover:opacity-90 transition-opacity"
          >
            Quick Add
          </button>
        </motion.div>
      </div>

      {/* Info */}
      <div className="p-4">
        {brand && (
          <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">
            {brand}
          </p>
        )}
        <h3 className="font-medium text-sm mb-2 line-clamp-1">{name}</h3>
        <div className="flex items-center gap-2">
          <span className="font-medium">₹{price.toLocaleString()}</span>
          {compareAtPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ₹{compareAtPrice.toLocaleString()}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
