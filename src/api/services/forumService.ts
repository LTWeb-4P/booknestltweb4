import { axiosInstance } from '../axiosInstance';
import {
  CreateForumCommentDto,
  CreateForumPostDto,
  ForumCommentDto,
  ForumPostDto,
  ForumPostDtoPageResult,
  SearchParams,
  UpdateForumCommentDto,
  UpdateForumPostDto,
} from '../types';

export const forumService = {
  getPosts: async (params: SearchParams): Promise<ForumPostDtoPageResult> => {
    console.log('1. [getPosts] Initial params:', JSON.stringify(params, null, 2));

    try {
      console.log('2. [getPosts] Calling API: GET /forum/posts');

      const response = await axiosInstance.get<ForumPostDtoPageResult>('/forum/posts', { params });

      console.log('3. [getPosts] Response status:', response.status);
      console.log('4. [getPosts] Response data:', response.data);

      return response.data;
    } catch (err: any) {
      console.error('❌ [getPosts] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  createPost: async (data: CreateForumPostDto): Promise<ForumPostDto> => {
    console.log('1. [createPost] Payload:', JSON.stringify(data, null, 2));

    try {
      console.log('2. [createPost] Calling API: POST /forum/posts');

      const response = await axiosInstance.post<ForumPostDto>('/forum/posts', data);

      console.log('3. [createPost] Response status:', response.status);
      console.log('4. [createPost] Response data:', response.data);

      return response.data;
    } catch (err: any) {
      console.error('❌ [createPost] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  getPostById: async (id: string): Promise<ForumPostDto> => {
    console.log(`1. [getPostById] ID: ${id}`);

    try {
      console.log(`2. [getPostById] Calling API: GET /forum/posts/${id}`);

      const response = await axiosInstance.get<ForumPostDto>(`/forum/posts/${id}`);

      console.log('3. [getPostById] Response status:', response.status);
      console.log('4. [getPostById] Response data:', response.data);

      return response.data;
    } catch (err: any) {
      console.error('❌ [getPostById] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  updatePost: async (id: string, data: UpdateForumPostDto): Promise<ForumPostDto> => {
    console.log(`1. [updatePost] ID: ${id}`);
    console.log('2. [updatePost] Payload:', JSON.stringify(data, null, 2));

    try {
      console.log(`3. [updatePost] Calling API: PUT /forum/posts/${id}`);

      const response = await axiosInstance.put<ForumPostDto>(`/forum/posts/${id}`, data);

      console.log('4. [updatePost] Response status:', response.status);
      console.log('5. [updatePost] Response data:', response.data);

      return response.data;
    } catch (err: any) {
      console.error('❌ [updatePost] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  deletePost: async (id: string): Promise<void> => {
    console.log(`1. [deletePost] ID: ${id}`);

    try {
      console.log(`2. [deletePost] Calling API: DELETE /forum/posts/${id}`);

      await axiosInstance.delete(`/forum/posts/${id}`);

      console.log('3. [deletePost] Completed successfully');
    } catch (err: any) {
      console.error('❌ [deletePost] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  pinPost: async (id: string): Promise<ForumPostDto> => {
    console.log(`1. [pinPost] ID: ${id}`);

    try {
      console.log(`2. [pinPost] Calling API: PATCH /forum/posts/${id}/pin`);

      const response = await axiosInstance.patch<ForumPostDto>(`/forum/posts/${id}/pin`);

      console.log('3. [pinPost] Response status:', response.status);
      console.log('4. [pinPost] Response data:', response.data);

      return response.data;
    } catch (err: any) {
      console.error('❌ [pinPost] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  lockPost: async (id: string): Promise<ForumPostDto> => {
    console.log(`1. [lockPost] ID: ${id}`);

    try {
      console.log(`2. [lockPost] Calling API: PATCH /forum/posts/${id}/lock`);

      const response = await axiosInstance.patch<ForumPostDto>(`/forum/posts/${id}/lock`);

      console.log('3. [lockPost] Response status:', response.status);
      console.log('4. [lockPost] Response data:', response.data);

      return response.data;
    } catch (err: any) {
      console.error('❌ [lockPost] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  getComments: async (postId: string): Promise<ForumCommentDto[]> => {
    console.log(`1. [getComments] Post ID: ${postId}`);

    try {
      console.log(`2. [getComments] Calling API: GET /forum/posts/${postId}/comments`);

      const response = await axiosInstance.get<ForumCommentDto[]>(`/forum/posts/${postId}/comments`);

      console.log('3. [getComments] Response status:', response.status);
      console.log('4. [getComments] Response data:', response.data);

      return response.data;
    } catch (err: any) {
      console.error('❌ [getComments] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  createComment: async (postId: string, data: CreateForumCommentDto): Promise<ForumCommentDto> => {
    console.log(`1. [createComment] Post ID: ${postId}`);
    console.log('2. [createComment] Payload:', JSON.stringify(data, null, 2));

    try {
      console.log(`3. [createComment] Calling API: POST /forum/posts/${postId}/comments`);

      const response = await axiosInstance.post<ForumCommentDto>(
        `/forum/posts/${postId}/comments`,
        data
      );

      console.log('4. [createComment] Response status:', response.status);
      console.log('5. [createComment] Response data:', response.data);

      return response.data;
    } catch (err: any) {
      console.error('❌ [createComment] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  updateComment: async (id: string, data: UpdateForumCommentDto): Promise<ForumCommentDto> => {
    console.log(`1. [updateComment] Comment ID: ${id}`);
    console.log('2. [updateComment] Payload:', JSON.stringify(data, null, 2));

    try {
      console.log(`3. [updateComment] Calling API: PUT /forum/comments/${id}`);

      const response = await axiosInstance.put<ForumCommentDto>(`/forum/comments/${id}`, data);

      console.log('4. [updateComment] Response status:', response.status);
      console.log('5. [updateComment] Response data:', response.data);

      return response.data;
    } catch (err: any) {
      console.error('❌ [updateComment] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },

  deleteComment: async (id: string): Promise<void> => {
    console.log(`1. [deleteComment] Comment ID: ${id}`);

    try {
      console.log(`2. [deleteComment] Calling API: DELETE /forum/comments/${id}`);

      await axiosInstance.delete(`/forum/comments/${id}`);

      console.log('3. [deleteComment] Completed successfully');
    } catch (err: any) {
      console.error('❌ [deleteComment] API Error:', {
        message: err?.message,
        status: err?.response?.status,
        backendError: err?.response?.data,
      });
      throw err;
    }
  },
};
