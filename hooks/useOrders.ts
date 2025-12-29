"use client"

import { useState, useEffect, useCallback } from "react"
import type { Order } from "@/lib/types"
import { ordersApi } from "@/lib/api/orders"
import type { ApiError } from "@/lib/api-client"

export function useOrders() {
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load orders from API
  const loadOrders = useCallback(async () => {
    try {
      const response = await ordersApi.list()
      setOrders(response.results)
    } catch (err) {
      const error = err as ApiError
      if (error.status !== 401) {
        setError(error.message)
      }
      setOrders([])
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadOrders()
  }, [loadOrders])

  const createOrder = useCallback(async (userId: string, items: any[], total: number) => {
    setError(null)
    try {
      const order = await ordersApi.create({
        items,
        payment_method: "card", // This can be passed as a parameter
      })
      setOrders((prev) => [order, ...prev])
      return order
    } catch (err) {
      const error = err as ApiError
      setError(error.message)
      throw error
    }
  }, [])

  const updateOrderStatus = useCallback(async (orderId: string, status: Order["status"]) => {
    setError(null)
    try {
      const updatedOrder = await ordersApi.updateStatus(orderId, status)
      setOrders((prev) => prev.map((order) => (order.id === orderId ? updatedOrder : order)))
    } catch (err) {
      const error = err as ApiError
      setError(error.message)
      throw error
    }
  }, [])

  const refreshOrders = useCallback(() => {
    return loadOrders()
  }, [loadOrders])

  return { orders, createOrder, updateOrderStatus, refreshOrders, isLoading, error }
}
