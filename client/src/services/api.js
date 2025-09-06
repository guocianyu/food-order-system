// API 服務
import authService from './auth';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api';

class ApiService {
  // 通用請求方法
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: authService.getAuthHeaders(),
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '請求失敗');
      }

      return data;
    } catch (error) {
      console.error('API 請求錯誤:', error);
      throw error;
    }
  }

  // 公開請求方法（不需要認證）
  async publicRequest(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || '請求失敗');
      }

      return data;
    } catch (error) {
      console.error('API 請求錯誤:', error);
      throw error;
    }
  }

  // 菜單相關
  async getMenu(available = false) {
    const params = available ? '?available=true' : '';
    return this.publicRequest(`/menu${params}`);
  }

  async addMenuItem(item) {
    return this.request('/menu', {
      method: 'POST',
      body: JSON.stringify(item),
    });
  }

  // 訂單相關
  async getOrders() {
    return this.request('/orders');
  }

  async createOrder(order) {
    return this.publicRequest('/orders', {
      method: 'POST',
      body: JSON.stringify(order),
    });
  }

  async updateOrderStatus(orderId, status) {
    return this.request(`/orders/${orderId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  // 儀表板相關
  async getDashboardStats() {
    return this.request('/dashboard/stats');
  }

  // 時段設定
  async getTimeSlots() {
    return this.publicRequest('/time-slots');
  }

  // 設置
  async getSettings() {
    return this.publicRequest('/settings');
  }
}

export default new ApiService();
