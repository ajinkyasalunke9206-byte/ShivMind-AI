// services/analytics.service.ts
import api from '../utils/api';

export const analyticsService = {
  async getOverview() {
    const response = await api.get('/analytics/overview');
    return response.data.data;
  },

  async getChartData() {
    const response = await api.get('/analytics/charts');
    return response.data.data;
  },

  async getActivity(page = 1, limit = 20) {
    const response = await api.get('/analytics/activity', { params: { page, limit } });
    return response.data.data;
  },
};
