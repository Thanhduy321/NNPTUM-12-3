# Project Setup Instructions

## User and Role Management API

### Project Overview
A Node.js Express API for managing users and roles with MongoDB. Includes CRUD operations, user enable/disable functionality, and role-based user queries.

### Setup Checklist

- [x] Clarify project requirements
- [x] Scaffold the project
- [x] Customize the project
- [x] Install required extensions
- [x] Compile the project
- [x] Create and run task
- [x] Launch the project
- [x] Ensure documentation is complete

### Prerequisites
- Node.js and npm installed
- MongoDB running locally or connection string in .env
- VS Code with REST Client extension (optional, for testing APIs)

### Installation & Running

#### Install Dependencies
```bash
npm install
```

#### Development Mode (with auto-reload)
```bash
npm run dev
```

#### Production Mode
```bash
npm start
```

Server runs on `http://localhost:5000` by default.

### Project Structure
```
├── models/              # Mongoose schemas
│   ├── User.js         # User model
│   └── Role.js         # Role model
├── controllers/        # Business logic
│   ├── userController.js
│   └── roleController.js
├── routes/            # API routes
│   ├── userRoutes.js
│   └── roleRoutes.js
├── server.js          # Main entry point
├── .env              # Environment variables
├── package.json      # Dependencies
└── README.md         # Full documentation
```

### Key Features Implemented
1. **CRUD Operations**: Get all, get by ID, create, update, delete for both User and Role
2. **User Enable/Disable**: POST /api/users/enable and POST /api/users/disable endpoints
3. **Role-based User Query**: GET /api/roles/:id/users endpoint

### API Documentation
See README.md for detailed API endpoint documentation with example requests.

### Environment Configuration
Configure in `.env` file:
- `MONGODB_URI`: MongoDB connection string
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment (development/production)

### Testing the API
Use tools like:
- Postman
- Thunder Client (VS Code extension)
- REST Client (VS Code extension)
- curl commands

Example curl to check health:
```bash
curl http://localhost:5000/api/health
```

### Notes
- MongoDB must be running for the API to work
- User password is stored as plain text (use bcrypt in production)
- All responses include success flag and data
- Timestamps are automatically set on creation
