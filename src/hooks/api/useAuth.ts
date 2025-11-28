import { useCallback } from 'react';
import { authService } from '../../api/services/authService';
import { useAsync } from '../useAsync';
import { LoginRequestDto, RegisterRequestDto, ResendVerificationDto } from '../../api/types';

export const useVerifyEmail = () => {
  const { execute, ...state } = useAsync(authService.verifyEmail);
  const verifyEmail = useCallback(
    (userId: string, token: string) => execute(userId, token),
    [execute]
  );
  return { verifyEmail, ...state };
};

export const useResendVerification = () => {
  const { execute, ...state } = useAsync(authService.resendVerification);
  const resendVerification = useCallback(
    (data: ResendVerificationDto) => execute(data),
    [execute]
  );
  return { resendVerification, ...state };
};

export const useRegister = () => {
  const { execute, ...state } = useAsync(authService.register);
  const register = useCallback(
    (data: RegisterRequestDto) => execute(data),
    [execute]
  );
  return { register, ...state };
};

export const useLogin = () => {
  const { execute, ...state } = useAsync(authService.login);
  const login = useCallback(
    (data: LoginRequestDto) => execute(data),
    [execute]
  );
  return { login, ...state };
};
