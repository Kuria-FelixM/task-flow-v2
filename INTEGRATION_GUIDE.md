# Frontend-Backend Integration Guide

This guide explains how to integrate the Django REST Framework backend with your Next.js frontend.

## 🔗 Environment Configuration

### 1. Update Frontend `.env.local`

Create or update the file at the root of your Next.js project:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 2. Running Both Services

**Terminal 1 - Frontend (Next.js)**
```bash
cd /path/to/frontend
npm run dev
# Frontend runs at http://localhost:3000
```

**Terminal 2 - Backend (Django)**
```bash
cd /path/to/backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
python manage.py runserver
# Backend runs at http://localhost:8000
```

---

## 📡 API Integration Points

### Authentication Flow

Your frontend's authentication hooks are already set up in `lib/api-client.ts`. The backend provides:

1. **Sign Up**: `POST /api/auth/signup/`
2. **Login**: `POST /api/auth/login/`
3. **Get Current User**: `GET /api/auth/me/`
4. **Refresh Token**: `POST /api/auth/refresh/`
5. **Logout**: `POST /api/auth/logout/`

The backend returns:
```json
{
  "user": { "id": 1, "email": "user@example.com", "name": "John", "is_admin": false },
  "access": "eyJ0eXAi...",
  "refresh": "eyJ0eXAi..."
}
```

### Services Integration

Your frontend's `useServices()` hook in `hooks/useServices.ts` will now fetch real data from:
- `GET /api/services/` - List services
- `GET /api/services/{id}/` - Get service details
- Filter by category: `GET /api/services/?category=essentials`
- Search: `GET /api/services/?search=website`

### Cart Integration

Your frontend's `useCart()` hook will use:
- `GET /api/cart/` - Get user's cart
- `POST /api/cart/items/` - Add to cart
- `PATCH /api/cart/items/{service_id}/` - Update quantity
- `DELETE /api/cart/items/{service_id}/` - Remove item
- `POST /api/cart/clear/` - Clear cart

### Orders Integration

Your frontend's `useOrders()` hook will use:
- `GET /api/orders/` - List user's orders
- `GET /api/orders/{id}/` - Get order details
- `POST /api/orders/` - Create order from cart
- `PATCH /api/orders/{id}/` - Update order status
- `POST /api/orders/{id}/cancel/` - Cancel order

### Plans Integration

For subscription plans:
- `GET /api/plans/` - List all plans
- `GET /api/plans/{id}/` - Get plan details

---

## 🔐 Token Management

The backend uses JWT tokens for authentication. Your frontend's `api-client.ts` already handles:

1. **Storing tokens**: Saves in localStorage after login
2. **Sending tokens**: Automatically adds `Authorization: Bearer <token>` header
3. **Token refresh**: Use `/api/auth/refresh/` when access token expires
4. **Clearing tokens**: Removes from localStorage on logout

---

## 🚀 Testing the Integration

### 1. Test Authentication

```bash
# Sign up
curl -X POST http://localhost:8000/api/auth/signup/ \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","name":"Test","password":"password123"}'

# Login
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@taskflow.com","password":"admin123"}'
```

### 2. Test Services

```bash
# Get all services
curl http://localhost:8000/api/services/

# Filter by category
curl http://localhost:8000/api/services/?category=essentials

# Search
curl http://localhost:8000/api/services/?search=website
```

### 3. Test Cart (requires token)

```bash
# Get cart
curl -H "Authorization: Bearer YOUR_TOKEN" \
  http://localhost:8000/api/cart/

# Add item
curl -X POST http://localhost:8000/api/cart/items/ \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"service_id":1,"quantity":1}'
```

### 4. Test Order Creation

```bash
curl -X POST http://localhost:8000/api/orders/ \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"billing_details":{"address":"123 Main St","city":"New York"}}'
```

---

## 📊 Sample Flow

### User Journey: Browse → Cart → Checkout

1. **Browse Services**
   ```
   GET /api/services/ → Displays all services
   GET /api/services/?category=essentials → Filters services
   ```

2. **View Service Details**
   ```
   GET /api/services/1/ → Service information
   ```

3. **Add to Cart**
   ```
   POST /api/cart/items/ → Adds service to cart
   GET /api/cart/ → Shows cart with items
   ```

4. **Update Cart**
   ```
   PATCH /api/cart/items/1/ → Updates quantity
   DELETE /api/cart/items/1/ → Removes item
   ```

5. **Checkout**
   ```
   POST /api/orders/ → Creates order from cart
   GET /api/orders/1/ → Shows order confirmation
   ```

6. **View Orders**
   ```
   GET /api/orders/ → Lists all user's orders
   ```

---

## 🐛 Troubleshooting Integration

### CORS Error
**Problem**: "Access to XMLHttpRequest blocked by CORS"

**Solution**: Ensure backend `.env` has:
```env
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
```

### 401 Unauthorized
**Problem**: API returns 401 error

**Solutions**:
- Check token is saved in localStorage
- Token might be expired - use refresh endpoint
- Login again to get new token
- Ensure `Authorization: Bearer <token>` header is present

### 404 Not Found
**Problem**: Endpoint returns 404

**Solutions**:
- Check endpoint URL matches API documentation
- Verify service/order IDs exist
- Check request method (GET, POST, PATCH, etc.)

### Database Empty
**Problem**: No services or plans appear

**Solution**: Run population command:
```bash
python manage.py populate_data
```

---

## 📝 Frontend Hook Updates

The existing hooks in your frontend will work with the backend. Here's what data they'll receive:

### useServices()
```javascript
const { services, loading, error } = useServices()
// Returns: Service[] with real database data
```

### useCart()
```javascript
const { cart, addItem, removeItem, updateQuantity, clear } = useCart()
// Returns: Cart with items and total
```

### useOrders()
```javascript
const { orders, loading, getOrderDetails } = useOrders()
// Returns: Order[] with real database data
```

---

## 🔄 Data Synchronization

The backend maintains state for:
- User profiles and authentication
- Service catalog
- Shopping carts per user
- Order history
- Subscription plans

Frontend uses localStorage for:
- JWT tokens
- Optional: Temporary cart state (for offline support)

---

## 🎯 Next Steps

1. ✅ Backend running at `http://localhost:8000`
2. ✅ Frontend running at `http://localhost:3000`
3. ✅ API URL configured in `.env.local`
4. ✅ Test authentication flow
5. ✅ Test service browsing
6. ✅ Test cart functionality
7. ✅ Test order creation
8. ✅ Test user dashboard

---

## 📚 Additional Resources

- **Full API Docs**: See `backend/README.md`
- **Example Requests**: See `backend/API_EXAMPLES.md`
- **Quick Start**: See `backend/QUICK_START.md`
- **Frontend Code**: Check `lib/api-client.ts` and `hooks/` directory

---

## ✅ Integration Checklist

- [ ] Backend installed and running
- [ ] Frontend `.env.local` configured with API URL
- [ ] Can sign up and login
- [ ] Can browse services
- [ ] Can add items to cart
- [ ] Can create orders
- [ ] Can view order history
- [ ] User profile accessible
- [ ] Token refresh working
- [ ] Error handling working
- [ ] CORS configured correctly
- [ ] Database populated with initial data

Once all items are checked, your full-stack application is ready!
