import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Product } from '../types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
}

export function mapCategoryToDestination(category: string): string {
  const mapping: Record<string, string> = {
    'beauty': 'Shimla Hills, HP',
    'fragrances': 'Kashmir Valley, J&K',
    'furniture': 'Jodhpur Heritage, RJ',
    'groceries': 'Munnar Spices, KL',
    'home-decoration': 'Jaipur Arts, RJ',
    'kitchen-accessories': 'Goa Beaches & Foods',
    'laptops': 'Bengaluru IT Hub, KA',
    'smartphones': 'Bengaluru IT Hub, KA',
    'mobile-accessories': 'Bengaluru IT Hub, KA',
    'tablets': 'Bengaluru IT Hub, KA',
    'skin-care': 'Rishikesh Yoga, UK',
    'mens-shirts': 'Delhi Heritage Markets',
    'mens-shoes': 'Delhi Heritage Markets',
    'womens-dresses': 'Jaipur Bazaars, RJ',
    'womens-shoes': 'Jaipur Bazaars, RJ',
    'womens-jewellery': 'Jaipur Royal Gems, RJ',
    'womens-bags': 'Jaipur Royal Gems, RJ',
    'tops': 'Mumbai Fashion Hub, MH',
    'mens-watches': 'Mumbai Fashion Hub, MH',
    'womens-watches': 'Mumbai Fashion Hub, MH',
    'sports-accessories': 'Solang Adventure, Manali',
    'sunglasses': 'Goa Sandy Beaches',
    'motorcycle': 'Leh Ladakh Highway',
    'vehicle': 'Himalayan Passes Road',
  };

  const normalized = category.toLowerCase().trim();
  return mapping[normalized] || `${category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')} India`;
}

interface TripDetails {
  title: string;
  description: string;
  images: string[];
}

export function mapProductToTrip(product: Product): Product {
  const id = product.id;
  const cat = product.category;
  
  let details: TripDetails;
  
  switch(cat) {
    case 'beauty':
      details = {
        title: [
          'Luxury Himalayan Wellness & Spa Retreat',
          'Chail Pine Forest Yoga & Spa Escape',
          'Wildflower Hall Wellness Expedition',
          'Shimla Ridge Spa & Meditation Tour'
        ][id % 4],
        description: 'Indulge in a premium health and rejuvenation package located in the serene hills of Shimla. Enjoy luxury valley-view suites, natural hot water springs, wellness counseling, organic herbal spa treatments, and daily yoga. Includes organic farm-to-table meals and light forest treks.',
        images: [
          'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80'
        ]
      };
      break;
    case 'fragrances':
      details = {
        title: [
          'Srinagar Houseboat & Saffron Fields Tour',
          'Gulmarg Meadow Scent & Botanical Expedition',
          'Pahalgam Valley Lavender & Rivers Cruise',
          'Dal Lake Shalimar Garden Fragrance Walk'
        ][id % 4],
        description: 'Experience the mesmerizing aromas of the crown jewel of India. Stay in high-end heritage houseboats on Dal Lake, walk through blooming lavender and saffron valleys, and learn essential oil extraction from botanical experts. Includes local Wazwan dining and Shikara boat rides.',
        images: [
          'https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80'
        ]
      };
      break;
    case 'furniture':
      details = {
        title: [
          'Jodhpur Royal Woodcraft & Fort Tour',
          'Mehrangarh Antique Design Exploration',
          'Thar Desert Craftsmanship Seminar',
          'Bishnoi Woodcarvers Artisanal Workshop'
        ][id % 4],
        description: 'Discover the architectural heritage and wood carving arts of Jodhpur\'s Blue City. Walk through old-city antique bazaars, visit royal forts, meet master carpenters preserving generations-old crafting styles, and create your own small carving souvenir. Traditional Rajasthani heritage stays included.',
        images: [
          'https://images.unsplash.com/photo-1477587458883-471a5ed94245?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80'
        ]
      };
      break;
    case 'groceries':
      details = {
        title: [
          'Munnar Tea Plantations & Spice Trail Tour',
          'Kerala Backwaters Culinary Cruise',
          'Wayanad Cardamom & Organic Farm Expedition',
          'Thekkady Pepper & Coffee Estate Walk'
        ][id % 4],
        description: 'Immerse your senses in Kerala\'s lush hills. Trek through pristine tea estates, gather fresh cardamom, cloves, and vanilla from spice plantations, learn traditional South Indian cooking from local family chefs, and sail on luxury backwater houseboats.',
        images: [
          'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1587135941948-670b381f08ec?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80'
        ]
      };
      break;
    case 'home-decoration':
      details = {
        title: [
          'Jaipur Blue Pottery & Block Printing Tour',
          'Amer Fort Frescoes & Textile Inspiration Walk',
          'Johari Bazaar Miniature Paintings Workshop',
          'Hawa Mahal Heritage Design & Craft Expedition'
        ][id % 4],
        description: 'Uncover the aesthetic secrets of the Pink City. Learn the techniques of block printing and blue pottery directly from master craftsmen. Enjoy guided visits to grand forts, stays in heritage boutique havelis, and luxury folk dance dinners.',
        images: [
          'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80'
        ]
      };
      break;
    case 'laptops':
    case 'smartphones':
    case 'mobile-accessories':
    case 'tablets':
      details = {
        title: [
          'Bengaluru Tech Parks & Startup Innovation Safari',
          'Silicon Valley of India Tech Hub Seminar',
          'Bengaluru Palace & IT Hub Fusion Tour',
          'Nandi Hills Sunrise & Smart City Expedition'
        ][id % 4],
        description: 'Dive into the heart of India\'s technical capital. Tour top software campuses, attend hardware prototyping meetups, network with local startup founders, and join modern design workshops. Includes stays in smart business hotels and craft brewery walks.',
        images: [
          'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=800&q=80'
        ]
      };
      break;
    case 'skin-care':
      details = {
        title: [
          'Rishikesh Ayurvedic Detox & Yoga Retreat',
          'Ganges River Meditation & Wellness Spa',
          'Ananda Himalayan Herb Rejuvenation Expedition',
          'Haridwar Spiritual Healing & Wellness Tour'
        ][id % 4],
        description: 'Heal your mind and body in the yoga capital of the world. Experience personalized Ayurvedic consultations, daily meditation on the banks of the Ganges, organic detox dining, deep-tissue herbal oil massage, and Himalayan forest yoga.',
        images: [
          'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=80'
        ]
      };
      break;
    case 'mens-shirts':
    case 'mens-shoes':
    case 'womens-dresses':
    case 'womens-shoes':
    case 'womens-jewellery':
    case 'womens-bags':
    case 'tops':
    case 'mens-watches':
    case 'womens-watches':
      details = {
        title: [
          'Chandni Chowk Heritage Silk & Jewelry Safari',
          'Delhi Fashion Runway & Textile Sourcing Tour',
          'Jaipur Royal Gemstones & Bridal Bazaars Tour',
          'Mumbai Haute Couture Shopping Escapade'
        ][id % 4],
        description: 'Walk through India\'s most iconic heritage market districts. Explore historic shops sourcing pure silk sarees, hand-woven Pashmina shawls, royal silver necklaces, and custom wedding apparel. Includes personal shopping guides and historic street food tastings.',
        images: [
          'https://images.unsplash.com/photo-1610016302534-6f67f1c968d8?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1605001011156-cbf0b0f67a51?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80'
        ]
      };
      break;
    case 'sports-accessories':
    case 'sunglasses':
      details = {
        title: [
          'Solang Valley Paragliding & Trekking Adventure',
          'Rohtang Pass Snow Trekking & Ski Expedition',
          'Goa Coastal Surfing & Sea Kayaking Camp',
          'Rishikesh Whitewater River Rafting Camp'
        ][id % 4],
        description: 'Feel the rush of adrenaline in India\'s ultimate adventure zones. Trek up Rohtang\'s snowy peaks, ski down Solang Valley slopes, raft through the high rapids of the Ganges, or surf in Goa\'s scenic bays. Led by certified mountain and water experts.',
        images: [
          'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'
        ]
      };
      break;
    case 'motorcycle':
    case 'vehicle':
      details = {
        title: [
          'Khardung La Pass Himalayan Motorcycle Expedition',
          'Manali to Leh Highway Ultimate Biking Road Trip',
          'Ladakh Royal Enfields & Nubra Valley Caravan',
          'Spiti Valley Rugged Road Trip Adventure'
        ][id % 4],
        description: 'Conquer the highest motorable passes in the world on a legendary Royal Enfield motorcycle. Ride alongside the Indus river, cross deep canyons, camp under a million stars in Pangong Lake, and conquer Khardung La Pass. Includes full mechanic back-up, luxury camp accommodations, and permits.',
        images: [
          'https://images.unsplash.com/photo-1480796927426-f609979314bd?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?auto=format&fit=crop&w=800&q=80'
        ]
      };
      break;
    default:
      details = {
        title: `${product.title} Himalayan Expedition`,
        description: `${product.description} Explore this amazing destination in India, featuring expert-guided treks, local stays, and cultural activities designed for travelers seeking unique experiences.`,
        images: [
          'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=800&q=80',
          'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80'
        ]
      };
  }
  
  // Calculate conversion rates and add base tour management fees in INR
  const scaledPrice = Math.round(product.price * 80 + 3500);

  return {
    ...product,
    title: details.title,
    description: details.description,
    price: scaledPrice,
    thumbnail: details.images[0],
    images: details.images
  };
}
