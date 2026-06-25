import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../types';

interface WishlistState {
  wishlist: Product[];
  toggleWishlist: (trip: Product) => void;
  isInWishlist: (id: number) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      wishlist: [],
      toggleWishlist: (trip) => {
        const { wishlist } = get();
        const exists = wishlist.some((t) => t.id === trip.id);
        if (exists) {
          set({ wishlist: wishlist.filter((t) => t.id !== trip.id) });
        } else {
          set({ wishlist: [...wishlist, trip] });
        }
      },
      isInWishlist: (id) => get().wishlist.some((t) => t.id === id),
      clearWishlist: () => set({ wishlist: [] }),
    }),
    {
      name: 'wishlist-storage',
    }
  )
);
