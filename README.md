# TaskFlow - Online Tasking Services Platform

A fully functional, self-service, payment-enabled online tasking services marketplace built with Next.js, featuring user authentication, shopping cart, order management, and an admin dashboard.

## Features

### For Customers
- **User Authentication**: Sign up and sign in with email/password
- **Services Marketplace**: Browse 7 different service categories
- **Flexible Plans**: Choose from Starter ($299), Professional ($699), or Enterprise (Custom) monthly plans
- **Shopping Cart**: Add multiple services and manage quantities
- **Checkout**: Mock payment processing with card validation
- **Order Tracking**: View order status and history in personal dashboard
- **Order Details**: Track individual orders with status timeline

### For Administrators
- **Admin Login**: Secure admin portal access
- **Dashboard Analytics**: View total revenue, orders, and completion metrics
- **Order Management**: Monitor all orders with real-time status updates
- **Order Details**: View detailed order information and customer data

## Services Offered

1. **Email & Admin Support** - $50/task
2. **Content Writing** - $75/task
3. **Web Design & Development** - $150/task
4. **SEO Optimization** - $100/task
5. **Data Entry & Management** - $40/task
6. **Social Media Management** - $90/task
7. **Graphic Design** - $120/task

## Pricing Plans

- **Starter**: $299/month - Up to 20 hours/month
- **Professional**: $699/month - Up to 80 hours/month (Recommended)
- **Enterprise**: Custom pricing - Unlimited hours/month

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **State Management**: React Hooks + localStorage
- **Authentication**: Client-side with localStorage
- **Database**: localStorage (mock data persistence)

## Getting Started

### Installation

```bash
# Using the shadcn CLI
npx shadcn-cli@latest init

# Or clone and install dependencies
npm install
```

### Running the Application

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Demo Credentials

### Admin Portal
- **Email**: admin@taskflow.com
- **Password**: admin123

Access admin dashboard at `/admin/login`

### Test User
You can create a test account directly through the sign-up page.

## File Structure

```
app/
├── page.tsx                 # Home/Landing page
├── auth/
│   ├── login/page.tsx      # User login
│   └── signup/page.tsx     # User registration
├── services/page.tsx        # Services marketplace
├── plans/page.tsx          # Pricing plans page
├── about/page.tsx          # About page
├── cart/page.tsx           # Shopping cart
├── checkout/page.tsx       # Payment checkout
├── dashboard/page.tsx      # User dashboard
├── order/[id]/page.tsx     # Order details
├── admin/
│   ├── login/page.tsx      # Admin login
│   └── dashboard/page.tsx  # Admin dashboard
├── success/page.tsx        # Payment success
├── error.tsx               # Error boundary
└── not-found.tsx           # 404 page

components/
├── header.tsx              # Navigation header
├── hero.tsx                # Hero section
├── intro.tsx               # Intro/benefits section
├── services-grid.tsx       # Services overview
├── pricing.tsx             # Pricing section
├── cta.tsx                 # Call-to-action
├── footer.tsx              # Footer
└── ui/                     # shadcn UI components

hooks/
├── useAuth.ts              # Authentication hook
├── useCart.ts              # Shopping cart hook
└── useOrders.ts            # Orders management hook

lib/
├── types.ts                # TypeScript types
├── services-data.ts        # Services and plans data
└── payment.ts              # Payment utilities

public/
└── images/                 # Service category images
```

## Key Features Explained

### Authentication Flow
1. Users sign up with email and password
2. Account data stored in localStorage
3. Session persists across page refreshes
4. Logout clears session data

### Shopping System
1. Browse services and add to cart
2. View cart with item quantities
3. Modify quantities or remove items
4. Proceed to checkout

### Checkout Process
1. Enter card details (mock validation)
2. Order created with processing status
3. Payment confirmation displayed
4. Order appears in user dashboard

### Admin Dashboard
1. Login with admin credentials
2. View key metrics (revenue, orders, completion rate)
3. Browse recent orders table
4. Monitor order statuses in real-time

## State Management

- **User Auth**: Stored in localStorage with useAuth hook
- **Shopping Cart**: Managed by useCart hook, persisted in localStorage
- **Orders**: Tracked by useOrders hook, organized by user ID
- **Admin Auth**: Validated client-side with localStorage

## Mobile-First Design

- Responsive layout that works on all screen sizes
- Touch-friendly interface elements
- Optimized forms for mobile input
- Mobile menu for navigation

## Security Considerations

For production deployment:
- Implement proper backend authentication with JWT tokens
- Hash passwords with bcrypt
- Validate payments with real payment processor (Stripe, etc.)
- Use HTTPS for all communications
- Implement CSRF protection
- Add rate limiting on login attempts
- Store sensitive data securely server-side

## Payment Processing

Current implementation uses mock payment processing for demonstration:
- Card number validation (16 digits)
- Expiry date validation (MM/YY format)
- CVV validation (3-4 digits)
- 2-second processing delay

For production, integrate with:
- Stripe
- PayPal
- Square
- Other payment gateways

## Future Enhancements

- [ ] Real payment processing integration
- [ ] Email notifications for orders
- [ ] Order status updates via email
- [ ] Customer support chat
- [ ] Service provider profiles
- [ ] Reviews and ratings system
- [ ] Subscription auto-renewal
- [ ] Invoicing system
- [ ] Advanced analytics
- [ ] Multi-currency support

## License

This project is open source and available under the MIT License.

## Support

For issues or questions, please create an issue in the repository.
