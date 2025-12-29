"use client"

import { useState, useEffect, useCallback } from "react"
import type { Service } from "@/lib/types"
import { servicesApi } from "@/lib/api/services"
import type { ApiError } from "@/lib/api-client"

export function useServices(category?: string, search?: string) {
  const [services, setServices] = useState<Service[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [hasMore, setHasMore] = useState(false)
  const [page, setPage] = useState(1)

  const loadServices = useCallback(
    async (pageNum = 1) => {
      setIsLoading(true)
      setError(null)
      try {
        const response = await servicesApi.list({
          category,
          search,
          page: pageNum,
        })

        if (pageNum === 1) {
          setServices(response.results)
        } else {
          setServices((prev) => [...prev, ...response.results])
        }

        setHasMore(response.next !== null)
      } catch (err) {
        const error = err as ApiError
        setError(error.message)
      } finally {
        setIsLoading(false)
      }
    },
    [category, search],
  )

  useEffect(() => {
    setPage(1)
    loadServices(1)
  }, [loadServices])

  const loadMore = useCallback(() => {
    const nextPage = page + 1
    setPage(nextPage)
    loadServices(nextPage)
  }, [page, loadServices])

  const refresh = useCallback(() => {
    setPage(1)
    loadServices(1)
  }, [loadServices])

  return { services, isLoading, error, hasMore, loadMore, refresh }
}
