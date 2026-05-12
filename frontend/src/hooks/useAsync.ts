import { useState, useCallback } from 'react';
import type { LoadingState } from '../types';

/**
 * Generic async handler hook with loading & error state
 */
export function useAsync<T>() {
  const [state, setState] = useState<LoadingState & { data: T | null }>({
    isLoading: false,
    error: null,
    data: null,
  });

  const execute = useCallback(async (asyncFn: () => Promise<T>) => {
    setState({ isLoading: true, error: null, data: null });
    try {
      const data = await asyncFn();
      setState({ isLoading: false, error: null, data });
      return data;
    } catch (err) {
      const error = err instanceof Error ? err.message : 'Unknown error';
      setState({ isLoading: false, error, data: null });
      throw err;
    }
  }, []);

  return { ...state, execute };
}
