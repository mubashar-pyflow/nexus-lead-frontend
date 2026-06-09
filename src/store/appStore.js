import { create } from 'zustand';

export const useAppStore = create((set) => ({
  // --- Search Page (Google Maps) State ---
  searchState: {
    category: '',
    location: '',
    limit: 10,
    leads: [],
  },
  setSearchState: (updates) => set((state) => ({
    searchState: { ...state.searchState, ...updates }
  })),

  // --- Website Scanner Tool State ---
  scannerState: {
    urls: '',
    results: [],
  },
  setScannerState: (updates) => set((state) => ({
    scannerState: { ...state.scannerState, ...updates }
  })),

  // --- AI Outreach Tool State ---
  outreachState: {
    contactId: null,
    businessName: '',
    industry: '',
    location: '',
    website: '',
    customContext: '',
    tone: 'Professional and authoritative',
    goal: 'Book a 15-minute discovery call',
    activeTab: 'cold_call',
    results: { cold_call: null, email: null, linkedin: null },
  },
  setOutreachState: (updates) => set((state) => ({
    outreachState: { ...state.outreachState, ...updates }
  })),
  setOutreachResult: (type, content) => set((state) => ({
    outreachState: {
      ...state.outreachState,
      results: { ...state.outreachState.results, [type]: content }
    }
  })),

}));
