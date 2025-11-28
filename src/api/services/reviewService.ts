import { axiosInstance } from '../axiosInstance';
import {
  AddReviewRequestDto,
  ReviewDetailDto,
  ReviewDetailDtoPageResult,
  ReviewListDtoPageResult,
  SearchParams,
  UpdateReviewRequestDto,
} from '../types';

export const reviewService = {
  getAll: async (params: SearchParams): Promise<ReviewListDtoPageResult> => {
    console.log('1. [getAll] Initial params:', JSON.stringify(params, null, 2));

    try {
      console.log('2. [getAll] Calling API: GET /reviews');

      const response = await axiosInstance.get<ReviewListDtoPageResult>('/reviews', { params });

      console.log('3. [getAll] Response status:', response.status);
      console.log('4. [getAll] Response data:', response.data);

      return response.data;
    } catch (err: any) {
      console.error('❌ [getAll] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  create: async (data: AddReviewRequestDto): Promise<ReviewDetailDto> => {
    console.log('1. [create] Payload:', JSON.stringify(data, null, 2));

    try {
      console.log('2. [create] Calling API: POST /reviews');

      const response = await axiosInstance.post<ReviewDetailDto>('/reviews', data);

      console.log('3. [create] Response status:', response.status);
      console.log('4. [create] Response data:', response.data);

      return response.data;
    } catch (err: any) {
      console.error('❌ [create] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  getByBookId: async (bookId: string, params: SearchParams): Promise<ReviewDetailDtoPageResult> => {
    console.log(`1. [getByBookId] Book ID: ${bookId}`);
    console.log('2. [getByBookId] Params:', JSON.stringify(params, null, 2));

    try {
      console.log(`3. [getByBookId] Calling API: GET /reviews/book/${bookId}`);

      const response = await axiosInstance.get<ReviewDetailDtoPageResult>(
        `/reviews/book/${bookId}`,
        { params },
      );

      console.log('4. [getByBookId] Response status:', response.status);
      console.log('5. [getByBookId] Response data:', response.data);

      return response.data;
    } catch (err: any) {
      console.error('❌ [getByBookId] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  getByUserId: async (userId: string, params: SearchParams): Promise<ReviewDetailDtoPageResult> => {
    console.log(`1. [getByUserId] User ID: ${userId}`);
    console.log('2. [getByUserId] Params:', JSON.stringify(params, null, 2));

    try {
      console.log(`3. [getByUserId] Calling API: GET /reviews/user/${userId}`);

      const response = await axiosInstance.get<ReviewDetailDtoPageResult>(
        `/reviews/user/${userId}`,
        { params },
      );

      console.log('4. [getByUserId] Response status:', response.status);
      console.log('5. [getByUserId] Response data:', response.data);

      return response.data;
    } catch (err: any) {
      console.error('❌ [getByUserId] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  getById: async (id: string): Promise<ReviewDetailDto> => {
    console.log(`1. [getById] Review ID: ${id}`);

    try {
      console.log(`2. [getById] Calling API: GET /reviews/${id}`);

      const response = await axiosInstance.get<ReviewDetailDto>(`/reviews/${id}`);

      console.log('3. [getById] Response status:', response.status);
      console.log('4. [getById] Response data:', response.data);

      return response.data;
    } catch (err: any) {
      console.error('❌ [getById] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  update: async (id: string, data: UpdateReviewRequestDto): Promise<ReviewDetailDto> => {
    console.log(`1. [update] Review ID: ${id}`);
    console.log('2. [update] Payload:', JSON.stringify(data, null, 2));

    try {
      console.log(`3. [update] Calling API: PUT /reviews/${id}`);

      const response = await axiosInstance.put<ReviewDetailDto>(`/reviews/${id}`, data);

      console.log('4. [update] Response status:', response.status);
      console.log('5. [update] Response data:', response.data);

      return response.data;
    } catch (err: any) {
      console.error('❌ [update] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  delete: async (id: string): Promise<void> => {
    console.log(`1. [delete] Review ID: ${id}`);

    try {
      console.log(`2. [delete] Calling API: DELETE /reviews/${id}`);

      await axiosInstance.delete(`/reviews/${id}`);

      console.log('3. [delete] Completed successfully');
    } catch (err: any) {
      console.error('❌ [delete] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },
};
