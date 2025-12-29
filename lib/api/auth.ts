// Authentication API endpoints
import { apiClient } from "../api-client"
import type { User } from "../types"

export interface LoginRequest {
  email: string
  password: string
}

export interface SignupRequest {
  email: string
  password: string
  name: string
}

export interface AuthResponse {
  user: User
  token: string
  refresh_token?: string
}

export const authApi = {
  async login(data: LoginRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>("/auth/login/", data)
    apiClient.setToken(response.token)
    return response
  },

  async signup(data: SignupRequest): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>("/auth/signup/", data)
    apiClient.setToken(response.token)
    return response
  },

  async logout(): Promise<void> {
    try {
      await apiClient.post("/auth/logout/")
    } finally {
      apiClient.setToken(null)
    }
  },

  async getCurrentUser(): Promise<User> {
    return apiClient.get<User>("/auth/me/")
  },

  async refreshToken(refreshToken: string): Promise<{ token: string }> {
    const response = await apiClient.post<{ token: string }>("/auth/refresh/", {
      refresh_token: refreshToken,
    })
    apiClient.setToken(response.token)
    return response
  },
}
