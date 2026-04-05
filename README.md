# User and Role Management API

A Node.js Express API for managing users and roles with MongoDB.

## Features

- **User Management**: CRUD operations for users
- **Role Management**: CRUD operations for roles
- **Enable/Disable Users**: Manage user status
- **Role-based User Queries**: Get all users belonging to a specific role
- **Database**: MongoDB with Mongoose ODM

## Installation

```bash
npm install
```

## Setup

1. Ensure MongoDB is running on `localhost:27017`
2. Create a `.env` file (already included with default values)
3. Install dependencies: `npm install`

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### User Endpoints

- **Get All Users**: `GET /api/users`
- **Get User by ID**: `GET /api/users/:id`
- **Create User**: `POST /api/users`
- **Update User**: `PUT /api/users/:id`
- **Delete User**: `DELETE /api/users/:id`
- **Enable User**: `POST /api/users/enable`
  - Body: `{ "email": "user@example.com", "username": "john" }`
- **Disable User**: `POST /api/users/disable`
  - Body: `{ "email": "user@example.com", "username": "john" }`

### Role Endpoints

- **Get All Roles**: `GET /api/roles`
- **Get Role by ID**: `GET /api/roles/:id`
- **Create Role**: `POST /api/roles`
- **Update Role**: `PUT /api/roles/:id`
- **Delete Role**: `DELETE /api/roles/:id`
- **Get Users by Role**: `GET /api/roles/:id/users`

## Example Requests

### Create a Role
```bash
POST /api/roles
Content-Type: application/json

{
  "name": "admin",
  "description": "Administrator role"
}
```

### Create a User
```bash
POST /api/users
Content-Type: application/json

{
  "username": "john",
  "password": "password123",
  "email": "john@example.com",
  "fullName": "John Doe",
  "role": "role_id_here"
}
```

### Enable User
```bash
POST /api/users/enable
Content-Type: application/json

{
  "email": "john@example.com",
  "username": "john"
}
```

### Get Users by Role
```bash
GET /api/roles/role_id_here/users
```

## Project Structure

```
.
├── models/
│   ├── User.js
│   └── Role.js
├── controllers/
│   ├── userController.js
│   └── roleController.js
├── routes/
│   ├── userRoutes.js
│   └── roleRoutes.js
├── server.js
├── .env
├── package.json
└── README.md
```

## Technologies Used

- Express.js - Web framework
- Mongoose - MongoDB ODM
- MongoDB - Database
- CORS - Cross-origin resource sharing
- dotenv - Environment variable management

## Notes

- User status defaults to `false` (disabled)
- Password is stored as plain text in this example (use bcrypt for production)
- All timestamps are automatically set to the current date
- User's avatar defaults to a stack overflow icon
- All role operations support full CRUD with soft delete capability
