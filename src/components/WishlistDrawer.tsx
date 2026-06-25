import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ArrowRight, Heart } from 'lucide-react';
import { useWishlistStore } from '../store/useWishlistStore';
import { Link } from 'react-router-dom';
import { formatPrice, mapCategoryToDestination } from '../utils';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function WishlistDrawer({ isOpen, onClose }: WishlistDrawerProps) {
  const { wishlist, toggleWishlist, clearWishlist } = useWishlistStore();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-background border-l border-border shadow-2xl flex flex-col h-full"
          >
            {/* Header */}
            <div className="p-6 border-b border-border flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                <h2 className="text-xl font-bold text-foreground">My Wishlist</h2>
                <span className="bg-primary/10 text-primary px-2.5 py-0.5 rounded-full text-xs font-semibold">
                  {wishlist.length}
                </span>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-muted rounded-full transition-colors"
                aria-label="Close Wishlist"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {wishlist.length > 0 ? (
                wishlist.map((trip) => (
                  <div
                    key={trip.id}
                    className="flex space-x-4 p-3 bg-card border border-border rounded-xl hover:border-primary/50 transition-colors group relative"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                      <img
                        src={trip.thumbnail || trip.images[0]}
                        alt={trip.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <Link
                          to={`/trip/${trip.id}`}
                          onClick={onClose}
                          className="font-bold text-foreground hover:text-primary transition-colors block truncate pr-8"
                        >
                          {trip.title}
                        </Link>
                        <span className="text-xs text-muted-foreground">
                          {mapCategoryToDestination(trip.category)}
                        </span>
                      </div>
                      <div className="flex justify-between items-end">
                        <span className="font-semibold text-sm text-foreground">
                          {formatPrice(trip.price)}
                        </span>
                        <Link
                          to={`/trip/${trip.id}`}
                          onClick={onClose}
                          className="text-xs text-primary flex items-center hover:underline font-medium"
                        >
                          Details <ArrowRight className="w-3.5 h-3.5 ml-1" />
                        </Link>
                      </div>
                    </div>

                    <button
                      onClick={() => toggleWishlist(trip)}
                      className="absolute top-3 right-3 p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center">
                    <Heart className="w-8 h-8 text-muted-foreground" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-bold text-lg">No saved trips</h3>
                    <p className="text-sm text-muted-foreground max-w-[250px]">
                      Start exploring and add your favorite travel packages here.
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="px-5 py-2.5 bg-primary text-primary-foreground font-semibold rounded-xl text-sm hover:bg-primary/90 transition-colors shadow-sm"
                  >
                    Start Exploring
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            {wishlist.length > 0 && (
              <div className="p-6 border-t border-border bg-card space-y-4">
                <div className="flex justify-between items-center text-sm font-semibold">
                  <span className="text-muted-foreground">Total Trips:</span>
                  <span className="text-foreground">{wishlist.length}</span>
                </div>
                <div className="flex space-x-3">
                  <button
                    onClick={clearWishlist}
                    className="flex-1 py-3 bg-muted hover:bg-muted/80 text-foreground font-semibold rounded-xl text-sm transition-colors"
                  >
                    Clear All
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 py-3 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl text-sm transition-colors shadow-md"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
