import { axiosInstance } from '../axiosInstance';
import { AddFavoriteDto, FavoriteBookDto } from '../types';

export const favoriteService = {
  getAll: async (): Promise<FavoriteBookDto[]> => {
    const response = await axiosInstance.get<FavoriteBookDto[]>('/favorites');
    return response.data;
  },

  add: async (data: AddFavoriteDto): Promise<void> => {
    await axiosInstance.post('/favorites', data);
  },

  remove: async (bookId: string): Promise<void> => {
    await axiosInstance.delete(`/favorites/${bookId}`);
  },

  check: async (bookId: string): Promise<boolean> => {
    const response = await axiosInstance.get<boolean>(`/favorites/check/${bookId}`);
    return response.data;
  },
};
