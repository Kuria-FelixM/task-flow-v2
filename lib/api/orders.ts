// Orders API endpoints
import { apiClient } from "../api-client"
import type { Order, CartItem } from "../types"

export interface OrdersListResponse {
  count: number
  next: string | null
  previous: string | null
  results: Order[]
}

export interface CreateOrderRequest {
  items: CartItem[]
  payment_method: string
  billing_details?: {
    name: string
    email: string
    address: string
    city: string
    country: string
    postal_code: string
  }
}

export const ordersApi = {
  async list(params?: {
    status?: Order["status"]
    page?: number
  }): Promise<OrdersListResponse> {
    const queryParams = new URLSearchParams()
    if (params?.status) queryParams.append("status", params.status)
    if (params?.page) queryParams.append("page", params.page.toString())

    const query = queryParams.toString()
    return apiClient.get<OrdersListResponse>(`/orders/${query ? `?${query}` : ""}`)
  },

  async get(id: string): Promise<Order> {
    return apiClient.get<Order>(`/orders/${id}/`)
  },

  async create(data: CreateOrderRequest): Promise<Order> {
    return apiClient.post<Order>("/orders/", data)
  },

  async updateStatus(id: string, status: Order["status"]): Promise<Order> {
    return apiClient.patch<Order>(`/orders/${id}/`, { status })
  },

  async cancel(id: string): Promise<Order> {
    return apiClient.post<Order>(`/orders/${id}/cancel/`)
  },

  // Admin endpoints
  async listAll(params?: {
    status?: Order["status"]
    user?: string
    page?: number
  }): Promise<OrdersListResponse> {
    const queryParams = new URLSearchParams()
    if (params?.status) queryParams.append("status", params.status)
    if (params?.user) queryParams.append("user", params.user)
    if (params?.page) queryParams.append("page", params.page.toString())

    const query = queryParams.toString()
    return apiClient.get<OrdersListResponse>(`/admin/orders/${query ? `?${query}` : ""}`)
  },
}
