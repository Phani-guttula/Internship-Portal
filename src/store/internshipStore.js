import { create } from 'zustand';
import { mockInternships } from '../utils/mockData';

const parseDuration = (str) => {
  if (!str) return 0;
  const match = str.match(/\d+/);
  return match ? parseInt(match[0], 10) : 0;
};

export const useInternshipStore = create((set, get) => ({
  internships: [],
  filteredInternships: [],
  isLoading: false,
  error: null,

  activeTab: 'explore',
  selectedInternship: null,
  isDetailsModalOpen: false,

  searchQuery: '',
  selectedProfiles: [],
  selectedLocations: [],
  selectedDurations: [],
  minStipend: 0,
  wfhOnly: false,

  sortBy: 'latest',

  bookmarkedIds: JSON.parse(localStorage.getItem('internsleek_bookmarks')) || [],
  recentlyViewedIds: JSON.parse(localStorage.getItem('internsleek_recent')) || [],
  theme: localStorage.getItem('internsleek_theme') || 'dark',

  setTheme: (theme) => {
    localStorage.setItem('internsleek_theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
    set({ theme });
  },

  toggleTheme: () => {
    get().setTheme(get().theme === 'dark' ? 'light' : 'dark');
  },

  setActiveTab: (tab) => set({ activeTab: tab }),

  setSearchQuery: (query) => {
    set({ searchQuery: query });
    get().applyFilters();
  },

  setSelectedProfiles: (profiles) => {
    set({ selectedProfiles: profiles });
    get().applyFilters();
  },

  setSelectedLocations: (locations) => {
    set({ selectedLocations: locations });
    get().applyFilters();
  },

  setSelectedDurations: (durations) => {
    set({ selectedDurations: durations });
    get().applyFilters();
  },

  setMinStipend: (stipend) => {
    set({ minStipend: stipend });
    get().applyFilters();
  },

  setWfhOnly: (wfh) => {
    set({ wfhOnly: wfh });
    get().applyFilters();
  },

  setSortBy: (sortBy) => {
    set({ sortBy });
    get().applyFilters();
  },

  clearAllFilters: () => {
    set({
      searchQuery: '',
      selectedProfiles: [],
      selectedLocations: [],
      selectedDurations: [],
      minStipend: 0,
      wfhOnly: false,
      sortBy: 'latest'
    });
    get().applyFilters();
  },

  openDetailsModal: (internship) => {
    set({ selectedInternship: internship, isDetailsModalOpen: true });
    get().addRecentlyViewed(internship.id);
  },

  closeDetailsModal: () => {
    set({ isDetailsModalOpen: false, selectedInternship: null });
  },

  setInternships: (data) => {
    set({ internships: data });
    get().applyFilters();
  },

  toggleBookmark: (id) => {
    const { bookmarkedIds } = get();
    const updated = bookmarkedIds.includes(id)
      ? bookmarkedIds.filter((bId) => bId !== id)
      : [...bookmarkedIds, id];

    localStorage.setItem('internsleek_bookmarks', JSON.stringify(updated));
    set({ bookmarkedIds: updated });
  },

  clearAllBookmarks: () => {
    localStorage.setItem('internsleek_bookmarks', JSON.stringify([]));
    set({ bookmarkedIds: [] });
  },

  addRecentlyViewed: (id) => {
    const { recentlyViewedIds } = get();
    const updated = [id, ...recentlyViewedIds.filter((rId) => rId !== id)].slice(0, 8);
    localStorage.setItem('internsleek_recent', JSON.stringify(updated));
    set({ recentlyViewedIds: updated });
  },

  fetchInternships: async () => {
    set({ isLoading: true, error: null });
    try {
      // Routes through local Vite dev proxy to bypass CORS/Cloudflare blocks
      const response = await fetch('/api-internships');
      if (!response.ok) throw new Error('API fetch failed');
      
      const data = await response.json();
      const meta = data.internships_meta || {};
      const ids = data.internship_ids || Object.keys(meta);
      
      const fetchedList = ids
        .map((id) => meta[id])
        .filter((item) => item && item.is_active)
        .map((item) => ({
          id: item.id,
          title: item.title || item.profile_name || 'Internship Position',
          company_name: item.company_name || 'Tech Company',
          company_logo: null,
          profile_name: item.profile_name || 'Software Engineering',
          work_from_home: item.work_from_home || false,
          type: item.work_from_home ? 'work_from_home' : 'regular',
          duration: item.duration || '3 Months',
          stipend: {
            salary: item.stipend?.salary || 'Stipend Unspecified',
            salaryValue1: item.stipend?.salaryValue1 || 0,
            salaryType: item.stipend?.salaryType || 'unspecified',
            currency: item.stipend?.currency || '₹',
            scale: item.stipend?.scale || 'permonth'
          },
          location_names: item.location_names || ['Bangalore'],
          locations: item.locations || [],
          posted_on: item.posted_on || 'Recently',
          postedOnDateTime: item.postedOnDateTime || Date.now() / 1000,
          start_date: item.start_date || 'Starts Immediately',
          is_premium: item.is_premium || false,
          labels_app_in_card: item.labels_app_in_card || ['Internship'],
          expires_at: item.expires_at || '',
          description: item.description || `Outstanding internship opportunity at ${item.company_name}. Build your professional experience, work on real production features, and collaborate closely with industry mentors.`,
          responsibilities: [
            "Work alongside engineering and product squads to implement customer requirements.",
            "Conduct visual code audits, write structural components, and optimize performance.",
            "Document implementation details and participate in architectural whiteboard meetings."
          ],
          requirements: [
            "Solid understanding of computer science fundamentals or core profile concepts.",
            "Hands-on project work in this domain.",
            "Highly driven, adaptive, and a strong collaborative team builder.",
            "Available to start immediately for the designated duration."
          ]
        }));

      const mergedList = [...fetchedList];
      mockInternships.forEach((mock) => {
        if (!mergedList.some((item) => item.id === mock.id)) {
          mergedList.push(mock);
        }
      });

      set({ internships: mergedList, isLoading: false });
      get().applyFilters();
    } catch (err) {
      console.warn('API fetch fell back to mock data: ', err.message);
      set({ internships: mockInternships, isLoading: false });
      get().applyFilters();
    }
  },

  applyFilters: () => {
    const {
      internships,
      searchQuery,
      selectedProfiles,
      selectedLocations,
      selectedDurations,
      minStipend,
      wfhOnly,
      sortBy
    } = get();

    let result = [...internships];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((item) => 
        item.title.toLowerCase().includes(q) ||
        item.company_name.toLowerCase().includes(q) ||
        item.profile_name.toLowerCase().includes(q) ||
        item.labels_app_in_card.some((s) => s.toLowerCase().includes(q))
      );
    }

    if (selectedProfiles.length > 0) {
      result = result.filter((item) => selectedProfiles.includes(item.profile_name));
    }

    if (selectedLocations.length > 0) {
      result = result.filter((item) => {
        if (selectedLocations.includes('Remote') && (item.work_from_home || item.type === 'work_from_home')) {
          return true;
        }
        return item.location_names.some((locStr) =>
          selectedLocations.some((selLoc) => locStr.toLowerCase().includes(selLoc.toLowerCase()))
        );
      });
    }

    if (selectedDurations.length > 0) {
      result = result.filter((item) => selectedDurations.includes(parseDuration(item.duration)));
    }

    if (minStipend > 0) {
      result = result.filter((item) => (item.stipend?.salaryValue1 || 0) >= minStipend);
    }

    if (wfhOnly) {
      result = result.filter((item) => item.work_from_home || item.type === 'work_from_home');
    }

    if (sortBy === 'latest') {
      result.sort((a, b) => b.postedOnDateTime - a.postedOnDateTime);
    } else if (sortBy === 'stipend_high') {
      result.sort((a, b) => (b.stipend?.salaryValue1 || 0) - (a.stipend?.salaryValue1 || 0));
    } else if (sortBy === 'duration_short') {
      result.sort((a, b) => parseDuration(a.duration) - parseDuration(b.duration));
    }

    set({ filteredInternships: result });
  }
}));
