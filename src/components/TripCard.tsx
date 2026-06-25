import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { Star, MapPin, Heart } from 'lucide-react';
import { formatPrice, mapCategoryToDestination } from '../utils';
import { useWishlistStore } from '../store/useWishlistStore';
import { motion } from 'framer-motion';

interface TripCardProps {
  trip: Product;
}

export default function TripCard({ trip }: TripCardProps) {
  const { toggleWishlist, isInWishlist } = useWishlistStore();
  const isFavorite = isInWishlist(trip.id);

  return (
    <motion.div
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col bg-card text-card-foreground rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-border transition-all duration-300"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={trip.thumbnail || trip.images[0]}
          alt={trip.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3 z-10">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              toggleWishlist(trip);
            }}
            className="p-2 bg-background/80 backdrop-blur-md rounded-full shadow-sm hover:bg-background transition-colors"
            aria-label="Toggle Wishlist"
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                isFavorite ? 'fill-red-500 text-red-500' : 'text-foreground/80'
              }`}
            />
          </button>
        </div>
        <div className="absolute top-3 left-3 z-10">
          <span className="px-2.5 py-1 text-xs font-semibold bg-primary text-primary-foreground rounded-full shadow-sm">
            Top Rated
          </span>
        </div>
      </div>

      <div className="flex flex-col flex-grow p-5">
        <div className="flex justify-between items-start mb-2">
          <div className="space-y-1">
            <h3 className="font-bold text-lg leading-tight line-clamp-1 group-hover:text-primary transition-colors">
              {trip.title}
            </h3>
            <div className="flex items-center text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 mr-1 flex-shrink-0" />
              <span className="truncate">{mapCategoryToDestination(trip.category)}</span>
            </div>
          </div>
          <div className="flex items-center space-x-1 bg-yellow-100 dark:bg-yellow-900/30 px-2 py-1 rounded-md text-yellow-700 dark:text-yellow-500 font-medium text-sm">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{trip.rating.toFixed(1)}</span>
          </div>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mt-2 mb-4 flex-grow">
          {trip.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border">
          <div className="flex flex-col">
            <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">
              Price
            </span>
            <span className="text-lg font-bold text-foreground">
              {formatPrice(trip.price)}
            </span>
          </div>
          <Link
            to={`/trip/${trip.id}`}
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium transition-colors bg-primary text-primary-foreground hover:bg-primary/90 rounded-lg shadow-sm"
          >
            Explore
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
