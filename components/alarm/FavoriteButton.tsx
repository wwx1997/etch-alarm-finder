'use client';
import { Star } from 'lucide-react';
import { useFavorites } from '@/hooks/useFavorites';
export function FavoriteButton({ id }: { id: string }) { const {isFavorite,toggleFavorite}=useFavorites(); const active=isFavorite(id); return <button className={`favorite-button ${active?'active':''}`} onClick={()=>toggleFavorite(id)}><Star size={17} fill={active?'currentColor':'none'}/>{active?'已收藏':'收藏'}</button> }
