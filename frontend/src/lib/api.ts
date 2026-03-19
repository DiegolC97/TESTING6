const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
const API_PREFIX = '/api/v1';

export interface Item {
  id: number;
  name: string;
  description?: string;
  is_active: boolean;
  created_at: string;
  updated_at?: string;
}

export interface ItemCreate {
  name: string;
  description?: string;
  is_active?: boolean;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    const url = `${this.baseUrl}${API_PREFIX}${endpoint}`;
    
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return response.json();
  }

  // Items endpoints
  async getItems(): Promise<Item[]> {
    return this.request<Item[]>('/items');
  }

  async getItem(id: number): Promise<Item> {
    return this.request<Item>(`/items/${id}`);
  }

  async createItem(data: ItemCreate): Promise<Item> {
    return this.request<Item>('/items', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateItem(id: number, data: Partial<ItemCreate>): Promise<Item> {
    return this.request<Item>(`/items/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteItem(id: number): Promise<void> {
    await this.request<void>(`/items/${id}`, {
      method: 'DELETE',
    });
  }

  // Health check
  async checkHealth(): Promise<{ status: string; database: string }> {
    return this.request('/health');
  }
}

export const apiClient = new ApiClient(API_URL);
