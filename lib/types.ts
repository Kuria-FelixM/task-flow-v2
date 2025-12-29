export interface User {
  id: string
  email: string
  name: string
  createdAt: string
}

export interface Service {
  id: string
  name: string
  description: string
  price: number
  category: string
  image: string
  features: string[]
  deliveryTime: number // in hours
}

export interface CartItem {
  serviceId: string
  quantity: number
  price: number
}

export interface Order {
  id: string
  userId: string
  items: CartItem[]
  total: number
  status: "pending" | "processing" | "completed" | "cancelled"
  createdAt: string
  updatedAt: string
}

export interface Plan {
  id: string
  name: string
  price: number
  hours: number
  features: string[]
}
