import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useThemeStore } from '../store/useThemeStore';
import { useWishlistStore } from '../store/useWishlistStore';
import { Moon, Sun, Heart, Map } from 'lucide-react';
import { motion } from 'framer-motion';
import WishlistDrawer from './WishlistDrawer';

export default function Navbar() {
  const { isDarkMode, toggleTheme } = useThemeStore();
  const wishlist = useWishlistStore((state) => state.wishlist);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2 group">
              <motion.div
                whileHover={{ rotate: 15, scale: 1.1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 10 }}
              >
                <Map className="w-8 h-8 text-primary group-hover:text-primary/80 transition-colors" />
              </motion.div>
              <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600 dark:to-blue-400">
                Buddy In Hills
              </span>
            </Link>

            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsWishlistOpen(true)}
                className="relative p-2 rounded-full hover:bg-muted transition-colors"
                aria-label="Wishlist"
              >
                <Heart className="w-5 h-5 text-foreground/80 hover:text-red-500 transition-colors" />
                {wishlist.length > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center w-4 h-4 text-[10px] font-bold text-white bg-red-500 rounded-full">
                    {wishlist.length}
                  </span>
                )}
              </button>
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-muted transition-colors"
                aria-label="Toggle Dark Mode"
              >
                {isDarkMode ? (
                  <Sun className="w-5 h-5 text-yellow-500" />
                ) : (
                  <Moon className="w-5 h-5 text-slate-700" />
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <WishlistDrawer isOpen={isWishlistOpen} onClose={() => setIsWishlistOpen(false)} />
    </>
  );
}
