import { useCallback } from 'react';
import { forumService } from '../../api/services/forumService';
import { useAsync } from '../useAsync';
import { useFetch } from '../useFetch';
import {
  CreateForumCommentDto,
  CreateForumPostDto,
  SearchParams,
  UpdateForumCommentDto,
  UpdateForumPostDto,
} from '../../api/types';

export const useGetForumPosts = (params: SearchParams) => {
  const serializedParams = JSON.stringify(params);
  const fetcher = useCallback(() => forumService.getPosts(params), [serializedParams]);
  return useFetch(fetcher, [serializedParams]);
};

export const useCreateForumPost = () => {
  const { execute, ...state } = useAsync(forumService.createPost);
  const createPost = useCallback(
    (data: CreateForumPostDto) => execute(data),
    [execute]
  );
  return { createPost, ...state };
};

export const useGetForumPost = (id: string) => {
  const fetcher = useCallback(() => forumService.getPostById(id), [id]);
  return useFetch(fetcher, [id]);
};

export const useUpdateForumPost = () => {
  const { execute, ...state } = useAsync(forumService.updatePost);
  const updatePost = useCallback(
    (id: string, data: UpdateForumPostDto) => execute(id, data),
    [execute]
  );
  return { updatePost, ...state };
};

export const useDeleteForumPost = () => {
  const { execute, ...state } = useAsync(forumService.deletePost);
  const deletePost = useCallback(
    (id: string) => execute(id),
    [execute]
  );
  return { deletePost, ...state };
};

export const usePinForumPost = () => {
  const { execute, ...state } = useAsync(forumService.pinPost);
  const pinPost = useCallback(
    (id: string) => execute(id),
    [execute]
  );
  return { pinPost, ...state };
};

export const useLockForumPost = () => {
  const { execute, ...state } = useAsync(forumService.lockPost);
  const lockPost = useCallback(
    (id: string) => execute(id),
    [execute]
  );
  return { lockPost, ...state };
};

export const useGetForumComments = (postId: string, options?: { enabled?: boolean }) => {
  const fetcher = useCallback(() => forumService.getComments(postId), [postId]);
  return useFetch(fetcher, [postId], options);
};

export const useCreateForumComment = () => {
  const { execute, ...state } = useAsync(forumService.createComment);
  const createComment = useCallback(
    (postId: string, data: CreateForumCommentDto) => execute(postId, data),
    [execute]
  );
  return { createComment, ...state };
};

export const useUpdateForumComment = () => {
  const { execute, ...state } = useAsync(forumService.updateComment);
  const updateComment = useCallback(
    (id: string, data: UpdateForumCommentDto) => execute(id, data),
    [execute]
  );
  return { updateComment, ...state };
};

export const useDeleteForumComment = () => {
  const { execute, ...state } = useAsync(forumService.deleteComment);
  const deleteComment = useCallback(
    (id: string) => execute(id),
    [execute]
  );
  return { deleteComment, ...state };
};
