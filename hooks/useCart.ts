"use client"

import { useState, useEffect, useCallback } from "react"
import type { CartItem } from "@/lib/types"
import { cartApi } from "@/lib/api/cart"
import type { ApiError } from "@/lib/api-client"

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load cart from API
  const loadCart = useCallback(async () => {
    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null
      if (!token) {
        setCart([])
        setIsLoading(false)
        return
      }
      const cartData = await cartApi.get()
      setCart(cartData.items || [])
    } catch (err) {
      const error = err as ApiError
      if (error.status !== 401) {
        console.error("Cart load error:", error.message)
        setError(error.message)
      }
      setCart([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadCart()
  }, [loadCart])

  const addToCart = useCallback(async (serviceId: string, price: number, quantity = 1) => {
    setError(null)
    try {
      const updatedCart = await cartApi.addItem({
        service_id: serviceId,
        quantity,
      })
      setCart(updatedCart.items)
    } catch (err) {
      const error = err as ApiError
      setError(error.message)
      throw error
    }
  }, [])

  const removeFromCart = useCallback(async (serviceId: string) => {
    setError(null)
    try {
      const updatedCart = await cartApi.removeItem(serviceId)
      setCart(updatedCart.items)
    } catch (err) {
      const error = err as ApiError
      setError(error.message)
      throw error
    }
  }, [])

  const updateQuantity = useCallback(async (serviceId: string, quantity: number) => {
    setError(null)
    try {
      const updatedCart = await cartApi.updateItem(serviceId, Math.max(1, quantity))
      setCart(updatedCart.items)
    } catch (err) {
      const error = err as ApiError
      setError(error.message)
      throw error
    }
  }, [])

  const clearCart = useCallback(async () => {
    setError(null)
    try {
      await cartApi.clear()
      setCart([])
    } catch (err) {
      const error = err as ApiError
      setError(error.message)
      throw error
    }
  }, [])

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return { cart, addToCart, removeFromCart, updateQuantity, clearCart, total, isLoading, error }
}
