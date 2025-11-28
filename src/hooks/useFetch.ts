import { useState, useEffect, useCallback } from 'react';

interface UseFetchState<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
}

export const useFetch = <T>(
  fetchFunction: () => Promise<T>,
  dependencies: any[] = [],
  options: { enabled?: boolean } = { enabled: true }
) => {
  const [state, setState] = useState<UseFetchState<T>>({
    data: null,
    error: null,
    loading: options.enabled ?? true,
  });

  const fetchData = useCallback(async () => {
    if (options.enabled === false) return;
    
    setState((prevState) => ({ ...prevState, loading: true, error: null }));
    try {
      const data = await fetchFunction();
      setState({ data, error: null, loading: false });
    } catch (error: any) {
      const errorMessage =
        error.response?.data?.message || error.message || 'Something went wrong';
      setState({ data: null, error: errorMessage, loading: false });
    }
  }, [fetchFunction, options.enabled]); // Be careful with fetchFunction stability

  useEffect(() => {
    fetchData();
  }, [...dependencies, options.enabled]);

  return { ...state, refetch: fetchData, setData: (data: T) => setState(prev => ({ ...prev, data })) };
};
