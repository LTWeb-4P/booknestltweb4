import { useCallback } from 'react';
import { reviewService } from '../../api/services/reviewService';
import { useAsync } from '../useAsync';
import { useFetch } from '../useFetch';
import {
  AddReviewRequestDto,
  SearchParams,
  UpdateReviewRequestDto,
} from '../../api/types';

export const useGetReviews = (params: SearchParams) => {
  const serializedParams = JSON.stringify(params);
  const fetcher = useCallback(() => reviewService.getAll(params), [serializedParams]);
  return useFetch(fetcher, [serializedParams]);
};

export const useCreateReview = () => {
  const { execute, ...state } = useAsync(reviewService.create);
  const createReview = useCallback(
    (data: AddReviewRequestDto) => execute(data),
    [execute]
  );
  return { createReview, ...state };
};

export const useGetReviewsByBook = (bookId: string, params: SearchParams, options?: { enabled?: boolean }) => {
  const serializedParams = JSON.stringify(params);
  const fetcher = useCallback(() => reviewService.getByBookId(bookId, params), [bookId, serializedParams]);
  return useFetch(fetcher, [bookId, serializedParams], options);
};

export const useGetReviewsByUser = (userId: string, params: SearchParams) => {
  const serializedParams = JSON.stringify(params);
  const fetcher = useCallback(() => reviewService.getByUserId(userId, params), [userId, serializedParams]);
  return useFetch(fetcher, [userId, serializedParams]);
};

export const useGetReview = (id: string) => {
  const fetcher = useCallback(() => reviewService.getById(id), [id]);
  return useFetch(fetcher, [id]);
};

export const useUpdateReview = () => {
  const { execute, ...state } = useAsync(reviewService.update);
  const updateReview = useCallback(
    (id: string, data: UpdateReviewRequestDto) => execute(id, data),
    [execute]
  );
  return { updateReview, ...state };
};

export const useDeleteReview = () => {
  const { execute, ...state } = useAsync(reviewService.delete);
  const deleteReview = useCallback(
    (id: string) => execute(id),
    [execute]
  );
  return { deleteReview, ...state };
};
