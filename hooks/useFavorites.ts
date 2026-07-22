'use client';
import { useEffect, useState } from 'react';
import { FAVORITES_KEY, readLocal, writeLocal } from '@/lib/storage';

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>([]);
  useEffect(() => setFavorites(readLocal<string[]>(FAVORITES_KEY, [])), []);
  const update = (next: string[]) => { setFavorites(next); writeLocal(FAVORITES_KEY, next); };
  return {
    favorites,
    isFavorite: (id: string) => favorites.includes(id),
    toggleFavorite: (id: string) => update(favorites.includes(id) ? favorites.filter(item => item !== id) : [id, ...favorites]),
    clearFavorites: () => update([])
  };
}
