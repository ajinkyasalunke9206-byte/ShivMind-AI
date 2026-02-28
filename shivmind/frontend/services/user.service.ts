// services/user.service.ts
import api from '../utils/api';

export const userService = {
  async getProfile() {
    const response = await api.get('/users/profile');
    return response.data.data;
  },

  async updateProfile(data: Partial<{
    name: string;
    bio: string;
    company: string;
    jobTitle: string;
    phone: string;
    avatar: string;
  }>) {
    const response = await api.put('/users/profile', data);
    return response.data.data;
  },

  async changePassword(currentPassword: string, newPassword: string) {
    const response = await api.put('/users/password', { currentPassword, newPassword });
    return response.data;
  },
};
