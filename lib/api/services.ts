// Services API endpoints
import { apiClient } from "../api-client"
import type { Service } from "../types"

export interface ServicesListResponse {
  count: number
  next: string | null
  previous: string | null
  results: Service[]
}

export const servicesApi = {
  async list(params?: {
    category?: string
    search?: string
    page?: number
  }): Promise<ServicesListResponse> {
    const queryParams = new URLSearchParams()
    if (params?.category) queryParams.append("category", params.category)
    if (params?.search) queryParams.append("search", params.search)
    if (params?.page) queryParams.append("page", params.page.toString())

    const query = queryParams.toString()
    return apiClient.get<ServicesListResponse>(`/services/${query ? `?${query}` : ""}`)
  },

  async get(id: string): Promise<Service> {
    return apiClient.get<Service>(`/services/${id}/`)
  },

  async create(data: Omit<Service, "id">): Promise<Service> {
    return apiClient.post<Service>("/services/", data)
  },

  async update(id: string, data: Partial<Service>): Promise<Service> {
    return apiClient.patch<Service>(`/services/${id}/`, data)
  },

  async delete(id: string): Promise<void> {
    return apiClient.delete(`/services/${id}/`)
  },
}
