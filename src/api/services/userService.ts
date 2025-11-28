import { axiosInstance } from '../axiosInstance';
import {
  AdminUpdateUserDto,
  SearchParams,
  UpdateUserProfileDto,
  UserDto,
  UserDtoPageResult,
} from '../types';

export const userService = {
  getAll: async (params: SearchParams): Promise<UserDtoPageResult> => {
    const response = await axiosInstance.get<UserDtoPageResult>('/users', {
      params,
    });
    return response.data;
  },

  getById: async (id: string): Promise<UserDto> => {
    const response = await axiosInstance.get<UserDto>(`/users/${id}`);
    return response.data;
  },

  updateProfile: async (id: string, data: UpdateUserProfileDto): Promise<UserDto> => {
    const response = await axiosInstance.put<UserDto>(`/users/${id}`, data);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/users/${id}`);
  },

  getCurrentUser: async (): Promise<UserDto> => {
    const response = await axiosInstance.get<UserDto>('/users/me');
    return response.data;
  },

  adminUpdateUser: async (id: string, data: AdminUpdateUserDto): Promise<UserDto> => {
    const response = await axiosInstance.put<UserDto>(`/users/admin/${id}`, data);
    return response.data;
  },

  uploadAvatar: async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    
    // Thử upload đến endpoint upload file nếu có, hoặc convert to base64
    try {
      const response = await axiosInstance.post<{ url: string }>('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data.url;
    } catch {
      // Fallback: Convert to data URL nếu server không support
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }
  },
};
