# API Integration Setup Guide

This application is configured to work with a Django REST Framework (DRF) backend API.

## Environment Configuration

1. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```

2. Update the API URL in `.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8000/api
   ```

## API Endpoints Expected

The frontend expects the following DRF API endpoints:

### Authentication
- `POST /api/auth/login/` - User login
- `POST /api/auth/signup/` - User registration
- `POST /api/auth/logout/` - User logout
- `GET /api/auth/me/` - Get current user
- `POST /api/auth/refresh/` - Refresh access token

### Services
- `GET /api/services/` - List all services (with pagination, search, category filter)
- `GET /api/services/:id/` - Get service details
- `POST /api/services/` - Create service (admin only)
- `PATCH /api/services/:id/` - Update service (admin only)
- `DELETE /api/services/:id/` - Delete service (admin only)

### Cart
- `GET /api/cart/` - Get user's cart
- `POST /api/cart/items/` - Add item to cart
- `PATCH /api/cart/items/:serviceId/` - Update cart item quantity
- `DELETE /api/cart/items/:serviceId/` - Remove item from cart
- `POST /api/cart/clear/` - Clear cart

### Orders
- `GET /api/orders/` - List user's orders (with pagination and status filter)
- `GET /api/orders/:id/` - Get order details
- `POST /api/orders/` - Create new order
- `PATCH /api/orders/:id/` - Update order status
- `POST /api/orders/:id/cancel/` - Cancel order
- `GET /api/admin/orders/` - List all orders (admin only)

### Plans
- `GET /api/plans/` - List all subscription plans
- `GET /api/plans/:id/` - Get plan details
- `POST /api/subscriptions/` - Create subscription

## Authentication Flow

The API uses JWT token-based authentication:
1. Login/Signup returns `{ user, token, refresh_token }`
2. Token is stored and sent in `Authorization: Bearer <token>` header
3. Refresh token is used to get new access token when expired

## Development Mode

When the backend API is not available, you can:
1. Use the mock data that's still available in `lib/services-data.ts`
2. Implement a fallback mechanism in the hooks
3. Use tools like MSW (Mock Service Worker) for API mocking

## API Response Formats

### Paginated Lists
```json
{
  "count": 100,
  "next": "http://api/endpoint/?page=2",
  "previous": null,
  "results": [...]
}
```

### Error Responses
```json
{
  "detail": "Error message",
  "errors": {
    "field_name": ["Error for this field"]
  }
}
