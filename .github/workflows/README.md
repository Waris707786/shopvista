# E-commerce Store Backend

This is the backend API for an e-commerce store built with Node.js, Express, and MongoDB.

## Features

- **User Authentication** - Register, login, and JWT authentication
- **Product Management** - CRUD operations, filtering, searching, and sorting
- **Shopping Cart** - Add/remove items, update quantities
- **Order Processing** - Place orders, track status, payment integration
- **User Profiles** - Manage account details, view order history
- **Admin Dashboard** - Manage products, orders, and users
- **Wishlist** - Save favorite products for later

## Tech Stack

- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JSON Web Tokens** - Authentication
- **bcrypt.js** - Password hashing

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and get token

### Products

- `GET /api/products` - Get all products with filtering and pagination
- `GET /api/products/:id` - Get a single product
- `POST /api/products` - Create a new product (Admin)
- `PUT /api/products/:id` - Update a product (Admin)
- `DELETE /api/products/:id` - Delete a product (Admin)
- `POST /api/products/:id/reviews` - Add a product review

### Orders

- `POST /api/orders` - Create a new order
- `GET /api/orders/me` - Get logged in user's orders
- `GET /api/orders/:id` - Get an order by ID
- `PUT /api/orders/:id/pay` - Update order to paid
- `PUT /api/orders/:id/deliver` - Update order to delivered (Admin)
- `PUT /api/orders/:id/status` - Update order status (Admin)
- `GET /api/orders` - Get all orders (Admin)

### Users

- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update user profile
- `GET /api/users/wishlist` - Get user wishlist
- `POST /api/users/wishlist/:id` - Add product to wishlist
- `DELETE /api/users/wishlist/:id` - Remove product from wishlist
- `GET /api/users` - Get all users (Admin)
- `DELETE /api/users/:id` - Delete a user (Admin)

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB

### Installation

1. Clone the repository
   ```
   git clone <repository-url>
   cd ecommerce-backend
   ```

2. Install dependencies
   ```
   npm install
   ```

3. Set up environment variables
   Create a `.env` file in the root directory with the following variables:
   ```
   NODE_ENV=development
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_jwt_secret_key_here
   ```

4. Seed the database with sample data
   ```
   npm run data:import
   ```

5. Start the server
   ```
   npm run dev
   ```

The server will start on port 5000 (or the port specified in the `.env` file).

## Development

- `npm start` - Start the server
- `npm run server` - Start the server with nodemon (auto-restart on file changes)
- `npm run dev` - Run both backend and frontend (if configured)
- `npm run data:import` - Import sample data to the database
- `npm run data:destroy` - Clear all data from the database

## License

This project is licensed under the MIT License. 