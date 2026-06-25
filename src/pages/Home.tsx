import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getTrips, getCategories, searchTrips, getTripsByCategory } from '../api';
import { useDebounce } from '../hooks/useDebounce';
import TripCard from '../components/TripCard';
import SkeletonCard from '../components/SkeletonCard';
import { EmptyState, ErrorState } from '../components/States';
import { Search, Compass } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { mapCategoryToDestination } from '../utils';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  
  const debouncedSearch = useDebounce(searchTerm, 500);

  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: getCategories,
  });

  const { data, isLoading, error, refetch, isFetching } = useQuery({
    queryKey: ['trips', debouncedSearch, selectedCategory],
    queryFn: () => {
      if (debouncedSearch) {
        return searchTrips(debouncedSearch);
      }
      if (selectedCategory) {
        return getTripsByCategory(selectedCategory);
      }
      return getTrips(0, 30);
    },
    staleTime: 5 * 60 * 1000,
  });

  // Handle category change, reset search
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category === selectedCategory ? '' : category);
    setSearchTerm('');
  };

  const trips = data?.products || [];
  const showSkeletons = isLoading || isFetching;

  if (error) {
    return <ErrorState error={error as Error} onRetry={() => refetch()} />;
  }

  return (
    <div className="space-y-10">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-primary/5 border border-border px-6 py-16 sm:py-24 flex flex-col items-center justify-center text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl space-y-6"
        >
          <div className="inline-flex items-center space-x-2 bg-background/80 backdrop-blur-sm px-4 py-1.5 rounded-full border border-border shadow-sm text-sm font-medium mb-4 text-primary">
            <Compass className="w-4 h-4" />
            <span>Discover Your Next Adventure</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Find the Perfect <span className="text-primary">Trip</span> for You
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Explore breathtaking destinations, top-rated travel packages, and unforgettable experiences curated just for you.
          </p>

          <div className="relative max-w-xl mx-auto mt-8">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <input
              type="text"
              placeholder="Search for trips, destinations, or keywords..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setSelectedCategory('');
              }}
              className="block w-full pl-11 pr-4 py-4 bg-background border border-border rounded-2xl text-foreground shadow-sm focus:ring-2 focus:ring-primary focus:border-transparent transition-all outline-none"
            />
          </div>
        </motion.div>
      </section>

      {/* Categories Filter */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold tracking-tight">Explore Categories</h2>
        </div>
        <div className="flex overflow-x-auto pb-4 gap-3 snap-x scrollbar-hide">
          {categories?.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`snap-start whitespace-nowrap px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground shadow-md'
                  : 'bg-card border border-border text-foreground hover:border-primary hover:text-primary'
              }`}
            >
              <span>{mapCategoryToDestination(category)}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Trips Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold tracking-tight">
            {selectedCategory ? `Trips in ${mapCategoryToDestination(selectedCategory)}` : debouncedSearch ? 'Search Results' : 'Trending Trips'}
          </h2>
          {!showSkeletons && <span className="text-muted-foreground text-sm">{data?.total || 0} trips</span>}
        </div>

        {showSkeletons ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : trips.length > 0 ? (
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.05 }
              }
            }}
          >
            <AnimatePresence>
              {trips.map((trip) => (
                <TripCard key={trip.id} trip={trip} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <EmptyState />
        )}
      </section>
    </div>
  );
}
