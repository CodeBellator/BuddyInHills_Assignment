import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getTripById } from '../api';
import { Star, MapPin, ArrowLeft, Share2, Heart, Check, Info, Clock, Calendar, Award } from 'lucide-react';
import { formatPrice, mapCategoryToDestination } from '../utils';
import { useWishlistStore } from '../store/useWishlistStore';
import { ErrorState } from '../components/States';
import { motion } from 'framer-motion';

export default function TripDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { toggleWishlist, isInWishlist } = useWishlistStore();

  const { data: trip, isLoading, error, refetch } = useQuery({
    queryKey: ['trip', id],
    queryFn: () => getTripById(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <div className="animate-pulse space-y-8">
        <div className="h-10 w-32 bg-muted rounded-md" />
        <div className="h-[60vh] bg-muted rounded-3xl" />
        <div className="space-y-4 max-w-3xl">
          <div className="h-10 bg-muted rounded-md w-3/4" />
          <div className="h-6 bg-muted rounded-md w-1/4" />
          <div className="h-32 bg-muted rounded-md w-full" />
        </div>
      </div>
    );
  }

  if (error || !trip) {
    return <ErrorState error={error as Error} onRetry={() => refetch()} />;
  }

  const isFavorite = isInWishlist(trip.id);

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: trip.title,
          text: `Check out this amazing trip: ${trip.title}`,
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  // Calculate tour parameters (duration, difficulty, and next departure) from trip ID
  const durationDays = (trip.id % 5) + 3; // between 3 and 7 days
  const durationNights = durationDays - 1;
  const durationStr = `${durationDays} Days / ${durationNights} Nights`;
  const difficulty = (trip.id % 3 === 0) ? 'Easy' : (trip.id % 3 === 1) ? 'Moderate' : 'Challenging';
  const nextDeparture = `In ${trip.id % 4 + 2} days`;
  const tourCode = `BIH-${trip.id.toString().padStart(4, '0')}`;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto space-y-8 pb-20"
    >
      <button
        onClick={() => navigate(-1)}
        className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-foreground transition-colors group"
      >
        <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
        Back to Results
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Images Section */}
        <div className="space-y-4">
          <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-muted border border-border shadow-lg">
            <img
              src={trip.images[0] || trip.thumbnail}
              alt={trip.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1.5 text-sm font-semibold bg-background/80 backdrop-blur-md text-foreground rounded-full shadow-sm">
                {mapCategoryToDestination(trip.category)}
              </span>
            </div>
          </div>
          {trip.images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {trip.images.slice(1, 5).map((img, i) => (
                <div key={i} className="aspect-square rounded-xl overflow-hidden bg-muted border border-border">
                  <img src={img} alt={`${trip.title} ${i+1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="flex flex-col">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
                {trip.title}
              </h1>
              <div className="flex items-center space-x-4 text-muted-foreground mb-6">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-1" />
                  <span className="capitalize">{mapCategoryToDestination(trip.category)}</span>
                </div>
                <div className="flex items-center text-yellow-500 font-medium bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-md">
                  <Star className="w-4 h-4 fill-current mr-1" />
                  {trip.rating.toFixed(1)} / 5
                </div>
              </div>
            </div>
            
            <div className="flex space-x-2">
              <button
                onClick={handleShare}
                className="p-3 rounded-full bg-card border border-border hover:bg-muted transition-colors shadow-sm"
                aria-label="Share"
              >
                <Share2 className="w-5 h-5" />
              </button>
              <button
                onClick={() => toggleWishlist(trip)}
                className={`p-3 rounded-full border border-border shadow-sm transition-colors ${
                  isFavorite ? 'bg-red-50 hover:bg-red-100 border-red-200 dark:bg-red-900/20 dark:border-red-900/50' : 'bg-card hover:bg-muted'
                }`}
                aria-label="Toggle Wishlist"
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
              </button>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 mb-8 shadow-sm">
            <div className="text-3xl font-bold text-foreground mb-1">
              {formatPrice(trip.price)}
            </div>
            <p className="text-sm text-green-600 dark:text-green-400 font-medium flex items-center gap-1.5">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full animate-ping" />
              Special Offer: Save {trip.discountPercentage}% with early-bird registration!
            </p>
            <button className="w-full mt-6 py-4 bg-primary text-primary-foreground rounded-xl font-bold text-lg hover:bg-primary/90 transition-colors shadow-md">
              Book Now
            </button>
          </div>

          <div className="space-y-8">
            <section>
              <h3 className="text-xl font-bold mb-3">About this trip</h3>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {trip.description}
              </p>
            </section>

            <section className="bg-muted/50 rounded-2xl p-6 border border-border/50">
              <h3 className="text-lg font-bold mb-4 flex items-center">
                <Info className="w-5 h-5 mr-2 text-primary" />
                Trip Information
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <li className="flex items-center text-muted-foreground">
                  <Check className="w-5 h-5 mr-3 text-green-500 flex-shrink-0" />
                  <span><strong className="text-foreground">Available Spots:</strong> {trip.stock} seats left</span>
                </li>
                <li className="flex items-center text-muted-foreground">
                  <Clock className="w-5 h-5 mr-3 text-green-500 flex-shrink-0" />
                  <span><strong className="text-foreground">Duration:</strong> {durationStr}</span>
                </li>
                <li className="flex items-center text-muted-foreground">
                  <Award className="w-5 h-5 mr-3 text-green-500 flex-shrink-0" />
                  <span><strong className="text-foreground">Difficulty:</strong> {difficulty}</span>
                </li>
                <li className="flex items-center text-muted-foreground">
                  <Calendar className="w-5 h-5 mr-3 text-green-500 flex-shrink-0" />
                  <span><strong className="text-foreground">Next Departure:</strong> {nextDeparture}</span>
                </li>
                <li className="flex items-center text-muted-foreground">
                  <Check className="w-5 h-5 mr-3 text-green-500 flex-shrink-0" />
                  <span><strong className="text-foreground">Tour Operator:</strong> {trip.brand || 'Buddy In Hills'}</span>
                </li>
                <li className="flex items-center text-muted-foreground">
                  <Check className="w-5 h-5 mr-3 text-green-500 flex-shrink-0" />
                  <span><strong className="text-foreground">Trip Code:</strong> #{tourCode}</span>
                </li>
              </ul>
            </section>

            {trip.reviews && trip.reviews.length > 0 && (
              <section className="border-t border-border pt-8">
                <h3 className="text-xl font-bold mb-6">Traveler Reviews</h3>
                <div className="space-y-4">
                  {trip.reviews.map((review, i) => (
                    <div key={i} className="p-4 bg-muted/30 border border-border/50 rounded-xl space-y-2">
                      <div className="flex justify-between items-center">
                        <div className="font-semibold text-foreground">{review.reviewerName}</div>
                        <div className="flex items-center text-yellow-500 font-medium text-sm">
                          <Star className="w-3.5 h-3.5 fill-current mr-1" />
                          {review.rating} / 5
                        </div>
                      </div>
                      <p className="text-muted-foreground text-sm italic">"{review.comment}"</p>
                      <div className="text-xs text-muted-foreground/80 flex items-center justify-between">
                        <span>Verified Explorer</span>
                        <span>{new Date(review.date).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
