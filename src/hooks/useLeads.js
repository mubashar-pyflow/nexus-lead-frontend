import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { scrapeLeads, getContacts, saveContact, removeContact, scanWebsite } from '../services/api';

export const useScrape = () => {
  return useMutation({
    mutationFn: scrapeLeads,
  });
};

export const useScanWebsite = () => {
  return useMutation({
    mutationFn: scanWebsite,
  });
};

export const useSavedContacts = (enabled = true) => {
  return useQuery({
    queryKey: ['contacts'],
    queryFn: getContacts,
    enabled,
    initialData: [],
  });
};

export const useSaveContact = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (contact) => {
      const newContact = { ...contact, savedAt: new Date().toISOString() };
      return saveContact(newContact);
    },
    onMutate: async (newContact) => {
      await queryClient.cancelQueries({ queryKey: ['contacts'] });
      const previousContacts = queryClient.getQueryData(['contacts']) || [];
      const exists = previousContacts.find(c => c.id === newContact.id);
      if (!exists) {
         queryClient.setQueryData(['contacts'], (old) => [newContact, ...(old || [])]);
      }
      return { previousContacts };
    },
    onError: (err, newContact, context) => {
      queryClient.setQueryData(['contacts'], context.previousContacts);
      alert("Database Error: Failed to save to Supabase.");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
    },
  });
};

export const useUpdateContact = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (updatedContact) => {
      // In a real app we'd have a PUT /api/contacts/:id. 
      // Here, saveContact (POST) acts as upsert or we can just blindly update state first.
      return saveContact(updatedContact); 
    },
    onSuccess: (data) => {
      queryClient.setQueryData(['contacts'], (old) => {
        return (old || []).map(c => c.id === data.data.id ? data.data : c);
      });
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
    }
  });
};

export const useRemoveContact = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: removeContact,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: ['contacts'] });
      const previousContacts = queryClient.getQueryData(['contacts']) || [];
      queryClient.setQueryData(['contacts'], (old) => (old || []).filter(c => c.id !== id));
      return { previousContacts };
    },
    onError: (err, id, context) => {
      queryClient.setQueryData(['contacts'], context.previousContacts);
      alert("Database Error: Failed to delete from Supabase.");
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['contacts'] });
    },
  });
};
