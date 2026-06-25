# Buddy In Hills - Trip Discovery Web Application

A responsive, highly polished Trip Discovery Web Application built as an assessment for Buddy In Hills. The application treats DummyJSON products as travel packages, offering users a seamless way to browse, search, and discover their next adventure.

## Features Built

### Mandatory Features:
- **Home Page**: Displays a responsive, grid-based list of trips.
- **Search**: Debounced search functionality to query trips efficiently.
- **Category Filter**: Allows users to filter trips by destinations (categories).
- **Trip Details Page**: Deep dive into trip information with image galleries, pricing, and ratings.
- **Responsive Design**: Works perfectly across Mobile, Tablet, and Desktop.
- **Loading State**: Beautiful Skeleton loading animations using Tailwind's `animate-pulse`.
- **Empty State**: Meaningful UI for empty search results.
- **Error Handling**: Graceful error states with retry mechanisms.

### Bonus Features Included:
- **Dark Mode**: System-aware theme toggle using Zustand and Tailwind.
- **Wishlist (Favorites) Drawer**: Persisted wishlist functionality using Local Storage, Zustand, and a sliding side drawer with smooth Framer Motion animations.
- **Debounced Search**: Optimized API calls utilizing a custom `useDebounce` hook.
- **Animations**: Smooth page transitions, staggered list appearances, and micro-interactions via Framer Motion.
- **Share Button**: Native Web Share API integration (with fallback to clipboard copy) on the Details page.
- **Image Lazy Loading**: Native browser lazy loading + blur-up placeholders.
- **Mapped Travel Destinations**: We solved the e-commerce category naming mismatch by dynamically mapping categories (e.g., `groceries`, `beauty`, `smartphones`) to authentic travel destinations (e.g., `Tuscany, Italy`, `Paris, France`, `Tokyo, Japan`) to ensure a coherent UI/UX.

## Technologies Used
- **React 19** (Vite + TypeScript)
- **Tailwind CSS** (Styling & Design System)
- **React Router DOM v7** (Routing)
- **TanStack React Query v5** (Data Fetching, Caching, & Loading States)
- **Axios** (API Client)
- **Zustand** (Global State Management for Theme and Wishlist)
- **Framer Motion** (Animations)
- **Lucide React** (Icons)

## Folder Structure
```text
src/
├── api/             # API client (Axios) and endpoint definitions
├── components/      # Reusable UI components (Navbar, TripCard, Skeletons, WishlistDrawer)
├── hooks/           # Custom React hooks (useDebounce)
├── pages/           # Application views (Home, TripDetails)
├── store/           # Zustand stores for state management (Theme, Wishlist)
├── types/           # TypeScript interfaces for API responses
├── utils/           # Helper functions (cn, formatPrice, mapCategoryToDestination)
├── App.tsx          # Main Application Component (Routing & Providers)
└── main.tsx         # Entry point
```

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Run the linter to verify code quality:
   ```bash
   npm run lint
   ```
4. Build the production application:
   ```bash
   npm run build
   ```

## Assumptions Made
- The DummyJSON `products` API maps to "trips/packages" where `brand` acts as the Tour Operator, `thumbnail` acts as the primary cover image, and `stock` acts as available slots.
- Dark mode is a highly requested feature for modern web apps, so a toggle was prioritized.
- To provide the best UX, debounced search was used instead of a submit button.
- We mapped dry product category strings to real-world travel destinations to align with the core booking concept.

## Challenges Faced
- **E-commerce terminology matching**: Mapping raw e-commerce categories to travel regions. This was solved by introducing a central helper function `mapCategoryToDestination` which handles mapping with beautiful country fallbacks.
- **State sharing for Wishlist**: The count badge and the slide-out drawer need to update in real-time. Resolved using Zustand with Local Storage persistence.

## Future Improvements
- **Infinite Scrolling**: Replace the current standard list fetching with React Query's `useInfiniteQuery` for seamless loading on scroll.
- **Advanced Filtering**: Add price range sliders and rating filters.
- **Booking Flow**: Implement a mock checkout/booking modal when a user clicks "Book Now".
