import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getSearchHistory, addSearchHistory, clearSearchHistory, removeSearchHistory } from '../services/api';

export const useSearchHistory = (enabled = true) => {
  return useQuery({
    queryKey: ['histories', 'search'],
    queryFn: getSearchHistory,
    enabled,
    initialData: [],
  });
};

export const useAddSearchHistory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (entry) => {
      const newEntry = { ...entry, id: `sh-${Date.now()}`, timestamp: new Date().toISOString() };
      return addSearchHistory(newEntry);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['histories', 'search'] });
    },
  });
};

export const useClearSearchHistory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: clearSearchHistory,
    onSuccess: () => {
      queryClient.setQueryData(['histories', 'search'], []);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['histories', 'search'] });
    },
  });
};

export const useRemoveSearchHistory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: removeSearchHistory,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['histories', 'search'] });
      const previous = queryClient.getQueryData(['histories', 'search']) || [];
      queryClient.setQueryData(['histories', 'search'], old => (old || []).filter(h => h.id !== id));
      return { previous };
    },
    onError: (err, id, context) => {
      queryClient.setQueryData(['histories', 'search'], context.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['histories', 'search'] });
    },
  });
};
