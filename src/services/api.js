import axios from 'axios';
import { supabase } from '../lib/supabase';

const appUrl = import.meta.env.VITE_APP_URL?.replace(/\/$/, '');
const apiBaseUrl = import.meta.env.VITE_API_URL || (appUrl ? `${appUrl}/api` : 'http://localhost:3001/api');

const api = axios.create({
  baseURL: apiBaseUrl
});

api.interceptors.request.use(async (config) => {
  const { data: { session } } = await supabase.auth.getSession();
  if (session) {
    config.headers.Authorization = `Bearer ${session.access_token}`;
  }
  return config;
});

export const scrapeLeads = async (payload) => {
  const { data } = await api.post('/scrape', payload);
  return data;
};

export const scanWebsite = async (url) => {
  const { data } = await api.post('/scrape/website', { url });
  return data;
};

export const getContacts = async () => {
  const { data } = await api.get('/contacts');
  return data;
};

export const saveContact = async (contact) => {
  const { data } = await api.post('/contacts', contact);
  return data;
};

export const removeContact = async (id) => {
  const { data } = await api.delete(`/contacts/${id}`);
  return data;
};

export const getSearchHistory = async () => {
  const { data } = await api.get('/history/search');
  return data;
};

export const addSearchHistory = async (entry) => {
  const { data } = await api.post('/history/search', entry);
  return data;
};

export const clearSearchHistory = async () => {
  const { data } = await api.delete('/history/search');
  return data;
};

export const removeSearchHistory = async (id) => {
  const { data } = await api.delete(`/history/search/${id}`);
  return data;
};

export const generateOutreach = async (payload) => {
  const { data } = await api.post('/ai/generate', payload);
  return data;
};

export default api;
