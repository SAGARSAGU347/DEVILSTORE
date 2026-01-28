import { Link } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, Search, Heart, ShoppingBag, User } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '@/store';
import { setCartOpen } from '@/store/cartSlice';
import { useAuth } from '@/hooks/useAuth';
import { motion, AnimatePresence } from 'framer-motion';

const navigation = [
  { name: 'New Arrivals', href: '/shop?filter=new' },
  { name: 'Women', href: '/category/women' },
  { name: 'Men', href: '/category/men' },
  { name: 'Kids', href: '/category/kids' },
  { name: 'Sale', href: '/shop?filter=sale' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dispatch = useDispatch();
  const { items } = useSelector((state: RootState) => state.cart);
  const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
  const { user } = useAuth();

  const cartItemsCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      {/* Announcement bar */}
      <div className="bg-foreground text-background text-center py-2 text-xs tracking-wide">
        FREE SHIPPING ON ORDERS OVER ₹2,999 | USE CODE: FIRST10 FOR 10% OFF
      </div>

      <div className="container-custom">
        <nav className="flex items-center justify-between h-16 lg:h-20">
          {/* Mobile menu button */}
          <button
            type="button"
            className="lg:hidden p-2 -ml-2"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </button>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-sm font-medium tracking-wide uppercase link-underline text-foreground/80 hover:text-foreground transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Logo */}
          <Link to="/" className="absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0">
            <h1 className="font-display text-2xl lg:text-3xl font-semibold tracking-tight">
              DEVIL SOUL STORE
            </h1>
          </Link>

          {/* Right actions */}
          <div className="flex items-center gap-4">
            <button className="hidden sm:flex p-2 hover:opacity-70 transition-opacity">
              <Search className="h-5 w-5" />
            </button>

            <Link
              to={user ? '/wishlist' : '/login'}
              className="relative p-2 hover:opacity-70 transition-opacity"
            >
              <Heart className="h-5 w-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-primary text-primary-foreground text-[10px] flex items-center justify-center font-medium">
                  {wishlistItems.length}
                </span>
              )}
            </Link>

            <Link
              to={user ? '/profile' : '/login'}
              className="hidden sm:flex p-2 hover:opacity-70 transition-opacity"
            >
              <User className="h-5 w-5" />
            </Link>

            <button
              onClick={() => dispatch(setCartOpen(true))}
              className="relative p-2 hover:opacity-70 transition-opacity"
            >
              <ShoppingBag className="h-5 w-5" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-primary text-primary-foreground text-[10px] flex items-center justify-center font-medium">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-foreground/20 z-50 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed inset-y-0 left-0 w-full max-w-xs bg-background z-50 lg:hidden shadow-xl"
            >
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h2 className="font-display text-xl font-semibold">Menu</h2>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 -mr-2"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <nav className="p-4 space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 text-lg font-medium border-b border-border/50"
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4 space-y-1">
                  {user ? (
                    <>
                      <Link
                        to="/profile"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-3 text-muted-foreground"
                      >
                        My Account
                      </Link>
                      <Link
                        to="/orders"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-3 text-muted-foreground"
                      >
                        Orders
                      </Link>
                    </>
                  ) : (
                    <Link
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block py-3 text-muted-foreground"
                    >
                      Sign In
                    </Link>
                  )}
                </div>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
