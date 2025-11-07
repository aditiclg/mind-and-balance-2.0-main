// Minimal API stub kept for compatibility with any remaining imports.
// All functions resolve with safe defaults so pages can run offline/local-only.

const dashboardService = {
  getDashboardData: async () => ({ data: null })
};

const exerciseService = {
  getExercises: async () => ({ data: [] })
};

const moodService = {
  addMoodEntry: async () => ({ data: null }),
  getMoodHistory: async () => ({ data: [] })
};

const journalService = {
  addJournalEntry: async () => ({ data: null }),
  getJournalEntries: async () => ({ data: [] })
};

const api = {
  get: async () => ({ data: null }),
  post: async () => ({ data: null })
};

export { dashboardService, exerciseService, moodService, journalService, api };
