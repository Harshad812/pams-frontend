import { apiService } from '../utils/apiService';
import type { NotificationResponse, ApiResponse } from '../types';

export class NotificationServices {
  async getNotifications(): Promise<NotificationResponse> {
    const response =
      await apiService.get<NotificationResponse>('/notifications');
    return response.data;
  }

  async markRead(id: string): Promise<void> {
    await apiService.put(`/notifications/${id}/read`);
  }

  async markAllRead(): Promise<ApiResponse> {
    const response = await apiService.put<ApiResponse>(
      '/notifications/read-all',
    );
    return response.data;
  }
}

export const notificationServices = new NotificationServices();
