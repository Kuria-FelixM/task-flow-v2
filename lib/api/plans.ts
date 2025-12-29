// Plans API endpoints
import { apiClient } from "../api-client"
import type { Plan } from "../types"

export const plansApi = {
  async list(): Promise<Plan[]> {
    return apiClient.get<Plan[]>("/plans/")
  },

  async get(id: string): Promise<Plan> {
    return apiClient.get<Plan>(`/plans/${id}/`)
  },

  async subscribe(
    planId: string,
    paymentMethodId: string,
  ): Promise<{
    subscription_id: string
    status: string
  }> {
    return apiClient.post("/subscriptions/", {
      plan_id: planId,
      payment_method_id: paymentMethodId,
    })
  },
}
