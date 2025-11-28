import { useState, useCallback } from 'react';

interface UseAsyncState<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

export const useAsync = <T, Args extends any[] = any[]>(
  asyncFunction: (...args: Args) => Promise<T>,
  immediate = false,
  initialArgs?: Args
) => {
  const [state, setState] = useState<UseAsyncState<T>>({
    data: null,
    error: null,
    loading: immediate,
  });

  const execute = useCallback(
    async (...args: Args) => {
      setState((prevState) => ({ ...prevState, loading: true, error: null }));
      try {
        const response = await asyncFunction(...args);
        setState({ data: response, error: null, loading: false });
        return response;
      } catch (error: any) {
        const errorMessage =
          error.response?.data?.message || error.message || 'Something went wrong';
        setState({ data: null, error: errorMessage, loading: false });
        throw error;
      }
    },
    [asyncFunction]
  );

  // If immediate is true, we could trigger it in a useEffect, but for simplicity
  // and to avoid infinite loops with dependencies, we'll let the consumer handle immediate execution
  // or use a separate useFetch hook for GET requests.

  return { ...state, execute };
};
