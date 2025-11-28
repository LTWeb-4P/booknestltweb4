import { useCallback } from 'react';
import { userService } from '../../api/services/userService';
import { useAsync } from '../useAsync';
import { useFetch } from '../useFetch';
import {
  AdminUpdateUserDto,
  SearchParams,
  UpdateUserProfileDto,
} from '../../api/types';

export const useGetUsers = (params: SearchParams, options?: { enabled?: boolean }) => {
  const serializedParams = JSON.stringify(params);
  const fetcher = useCallback(() => userService.getAll(params), [serializedParams]);
  return useFetch(fetcher, [serializedParams], options);
};

export const useGetUser = (id: string) => {
  const fetcher = useCallback(() => userService.getById(id), [id]);
  return useFetch(fetcher, [id]);
};

export const useUpdateUserProfile = () => {
  const { execute, ...state } = useAsync(userService.updateProfile);
  const updateUserProfile = useCallback(
    (id: string, data: UpdateUserProfileDto) => execute(id, data),
    [execute]
  );
  return { updateUserProfile, ...state };
};

export const useDeleteUser = () => {
  const { execute, ...state } = useAsync(userService.delete);
  const deleteUser = useCallback(
    (id: string) => execute(id),
    [execute]
  );
  return { deleteUser, ...state };
};

export const useGetCurrentUser = () => {
  const fetcher = useCallback(() => userService.getCurrentUser(), []);
  return useFetch(fetcher, []);
};

export const useAdminUpdateUser = () => {
  const { execute, ...state } = useAsync(userService.adminUpdateUser);
  const adminUpdateUser = useCallback(
    (id: string, data: AdminUpdateUserDto) => execute(id, data),
    [execute]
  );
  return { adminUpdateUser, ...state };
};
