# TECHZO Backend API

Complete Node.js/Express backend for the TECHZO Smart Appliance Management Platform.

## Features

- ✅ RESTful API architecture
- ✅ JWT-based authentication
- ✅ Role-based authorization (Customer, Technician, Delivery Agent, Admin)
- ✅ In-memory database simulation
- ✅ Complete CRUD operations
- ✅ Simulated payment gateway integration
- ✅ Real-time status tracking
- ✅ Notification system
- ✅ Analytics and reporting

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcryptjs
- **UUID Generation**: uuid

## Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (copy from `.env.example`):
```bash
cp .env.example .env
```

4. Update the `.env` file with your configuration:
```env
PORT=5000
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

## Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication (`/api/auth`)
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/verify` - Verify JWT token

### Users (`/api/users`)
- `GET /api/users/profile` - Get current user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/:id` - Get user by ID

### Products (`/api/products`)
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/categories` - Get all categories
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product (Admin only)
- `PUT /api/products/:id` - Update product (Admin only)

### Orders (`/api/orders`)
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id/status` - Update order status
- `PUT /api/orders/:id/cancel` - Cancel order

### Services (`/api/services`)
- `POST /api/services` - Create service request
- `GET /api/services` - Get all services
- `GET /api/services/available` - Get available services (Technician)
- `GET /api/services/:id` - Get service by ID
- `PUT /api/services/:id/assign` - Assign technician
- `PUT /api/services/:id/status` - Update service status
- `PUT /api/services/:id/complete` - Mark service as completed

### Delivery (`/api/delivery`)
- `GET /api/delivery` - Get all deliveries
- `GET /api/delivery/available` - Get available deliveries
- `POST /api/delivery/assign` - Assign delivery to agent
- `PUT /api/delivery/:id/status` - Update delivery status
- `GET /api/delivery/:id` - Get delivery by ID

### Payments (`/api/payments`)
- `POST /api/payments/initiate` - Initiate payment
- `POST /api/payments/process` - Process payment (simulated)
- `GET /api/payments` - Get all payments
- `GET /api/payments/:id` - Get payment by ID
- `POST /api/payments/refund` - Initiate refund (Admin only)
- `GET /api/payments/gateways/list` - Get payment gateways

### Technicians (`/api/technicians`)
- `GET /api/technicians` - Get all technicians (Admin)
- `GET /api/technicians/available` - Get available technicians
- `GET /api/technicians/:id` - Get technician by ID
- `PUT /api/technicians/:id/status` - Update technician status
- `GET /api/technicians/:id/stats` - Get technician statistics
- `PUT /api/technicians/:id/rating` - Update technician rating

### Admin (`/api/admin`)
- `GET /api/admin/dashboard` - Get dashboard statistics
- `GET /api/admin/users` - Get all users with filters
- `GET /api/admin/orders` - Get all orders with filters
- `GET /api/admin/services` - Get all services with filters
- `GET /api/admin/payments` - Get all payments with analytics
- `PUT /api/admin/users/:id` - Update user details
- `DELETE /api/admin/users/:id` - Delete user
- `GET /api/admin/analytics/revenue` - Get revenue analytics
- `GET /api/admin/analytics/performance` - Get performance analytics

## Default Users

The system comes with pre-configured demo users:

| Role | Email | Password |
|------|-------|----------|
| Customer | customer@techzo.com | customer123 |
| Technician | technician@techzo.com | tech123 |
| Delivery Agent | delivery@techzo.com | delivery123 |
| Admin | admin@techzo.com | admin123 |

## Authentication

Most endpoints require authentication. Include the JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Response Format

### Success Response:
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Error Response:
```json
{
  "success": false,
  "message": "Error message"
}
```

## Payment Gateways (Simulated)

The following payment gateways are simulated:
- Razorpay
- Paytm
- PhonePe
- Google Pay (GPay)
- PayPal

Payment processing has a 95% success rate simulation.

## Project Structure

```
backend/
├── data/
│   └── database.js          # In-memory database
├── middleware/
│   └── auth.js              # Authentication middleware
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── users.js             # User routes
│   ├── products.js          # Product routes
│   ├── orders.js            # Order routes
│   ├── services.js          # Service routes
│   ├── delivery.js          # Delivery routes
│   ├── payments.js          # Payment routes
│   ├── technicians.js       # Technician routes
│   └── admin.js             # Admin routes
├── .env.example             # Environment variables example
├── package.json             # Dependencies
├── server.js                # Entry point
└── README.md                # Documentation
```

## CORS Configuration

CORS is enabled for all origins in development. For production, configure specific origins in `server.js`.

## Error Handling

The API includes comprehensive error handling with appropriate HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Development Notes

- The database is in-memory, so data will be reset when the server restarts
- For production, replace the in-memory database with a real database (MongoDB, PostgreSQL, etc.)
- Update JWT_SECRET in production
- Configure proper CORS origins for production
- Implement proper password validation (currently simplified for demo)

## Support

For issues or questions, please contact the development team.

---

© 2025 TECHZO. All rights reserved.
