import { axiosInstance } from '../axiosInstance';
import {
  LoginRequestDto,
  LoginResponseDto,
  RegisterRequestDto,
  ResendVerificationDto,
} from '../types';

export const authService = {
  verifyEmail: async (userId: string, token: string) => {
    const response = await axiosInstance.get('/auth/verify-email', {
      params: { userId, token },
    });
    return response.data;
  },

  resendVerification: async (data: ResendVerificationDto) => {
    const response = await axiosInstance.post('/auth/resend-verification', data);
    return response.data;
  },

  register: async (data: RegisterRequestDto) => {
    const response = await axiosInstance.post('/auth/register', data);
    return response.data;
  },

  login: async (data: LoginRequestDto): Promise<LoginResponseDto> => {
    const response = await axiosInstance.post<LoginResponseDto>('/auth/login', data);
    return response.data;
  },
};
