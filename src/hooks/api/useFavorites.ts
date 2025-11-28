import { useCallback } from 'react';
import { favoriteService } from '../../api/services/favoriteService';
import { useAsync } from '../useAsync';
import { useFetch } from '../useFetch';
import { AddFavoriteDto } from '../../api/types';

export const useGetFavorites = () => {
  const fetcher = useCallback(() => favoriteService.getAll(), []);
  return useFetch(fetcher, []);
};

export const useAddFavorite = () => {
  const { execute, ...state } = useAsync(favoriteService.add);
  const addFavorite = useCallback(
    (data: AddFavoriteDto) => execute(data),
    [execute]
  );
  return { addFavorite, ...state };
};

export const useRemoveFavorite = () => {
  const { execute, ...state } = useAsync(favoriteService.remove);
  const removeFavorite = useCallback(
    (bookId: string) => execute(bookId),
    [execute]
  );
  return { removeFavorite, ...state };
};

export const useCheckFavorite = (bookId: string) => {
  const fetcher = useCallback(() => favoriteService.check(bookId), [bookId]);
  return useFetch(fetcher, [bookId]);
};
