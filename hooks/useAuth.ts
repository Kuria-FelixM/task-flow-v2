"use client"

import { useState, useEffect, useCallback } from "react"
import type { User } from "@/lib/types"
import { authApi } from "@/lib/api/auth"
import type { ApiError } from "@/lib/api-client"

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // Check if user is authenticated on mount
    const loadUser = async () => {
      try {
        const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null
        if (!token) {
          setUser(null)
          setIsLoading(false)
          return
        }
        const currentUser = await authApi.getCurrentUser()
        setUser(currentUser)
      } catch (err) {
        // User is not authenticated or token expired
        console.error("Failed to load user:", err)
        setUser(null)
      } finally {
        setIsLoading(false)
      }
    }

    loadUser()
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    setError(null)
    setIsLoading(true)
    try {
      const response = await authApi.login({ email, password })
      setUser(response.user)
      // Store refresh token if provided
      if (response.refresh_token) {
        localStorage.setItem("refresh_token", response.refresh_token)
      }
      return response.user
    } catch (err) {
      const error = err as ApiError
      setError(error.message)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  const signup = useCallback(async (email: string, password: string, name: string) => {
    setError(null)
    setIsLoading(true)
    try {
      const response = await authApi.signup({ email, password, name })
      setUser(response.user)
      // Store refresh token if provided
      if (response.refresh_token) {
        localStorage.setItem("refresh_token", response.refresh_token)
      }
      return response.user
    } catch (err) {
      const error = err as ApiError
      setError(error.message)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [])

  const logout = useCallback(async () => {
    setIsLoading(true)
    try {
      await authApi.logout()
    } catch (err) {
      console.error("Logout error:", err)
    } finally {
      setUser(null)
      localStorage.removeItem("refresh_token")
      setIsLoading(false)
    }
  }, [])

  return { user, isLoading, error, login, signup, logout }
}
