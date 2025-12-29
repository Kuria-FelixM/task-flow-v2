// Cart API endpoints
import { apiClient } from "../api-client"
import type { CartItem } from "../types"

export interface Cart {
  id: string
  user: string
  items: CartItem[]
  total: number
  created_at: string
  updated_at: string
}

export interface AddToCartRequest {
  service_id: string
  quantity: number
}

export const cartApi = {
  async get(): Promise<Cart> {
    return apiClient.get<Cart>("/cart/")
  },

  async addItem(data: AddToCartRequest): Promise<Cart> {
    return apiClient.post<Cart>("/cart/items/", data)
  },

  async updateItem(serviceId: string, quantity: number): Promise<Cart> {
    return apiClient.patch<Cart>(`/cart/items/${serviceId}/`, { quantity })
  },

  async removeItem(serviceId: string): Promise<Cart> {
    return apiClient.delete<Cart>(`/cart/items/${serviceId}/`)
  },

  async clear(): Promise<void> {
    return apiClient.post("/cart/clear/")
  },
}
