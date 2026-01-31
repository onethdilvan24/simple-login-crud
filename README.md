# Simple Login CRUD Application

A full-stack authentication and user management system built with **Next.js 14**, **MongoDB**, and **Docker**.

## 🚀 Features

- ✅ User Registration & Login with password hashing (bcrypt)
- ✅ Full CRUD Operations (Create, Read, Update, Delete)
- ✅ RESTful API with Next.js App Router
- ✅ MongoDB database integration
- ✅ Docker containerization for easy deployment
- ✅ TypeScript for type safety
- ✅ Modern, responsive UI

## 📋 Prerequisites

- [Docker](https://www.docker.com/get-started) (version 20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (version 2.0+)

## 🐳 Quick Start with Docker

```bash
# Clone or navigate to the project directory
cd simple-login-crud

# Build and run with Docker Compose
docker-compose up --build

# Access the app at http://localhost:3000
```

To stop the application:
```bash
docker-compose down
```

To remove all data (including database):
```bash
docker-compose down -v
```

## 💻 Local Development (Without Docker)

```bash
# Install dependencies
npm install

# Create .env.local file
echo "MONGODB_URI=mongodb://localhost:27017/loginCrudDB" > .env.local

# Start MongoDB (using Docker)
docker run -d -p 27017:27017 --name mongodb mongo:7.0

# Run the development server
npm run dev
```

## 📚 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/users` | Get all users |
| GET | `/api/users/[id]` | Get single user |
| PUT | `/api/users/[id]` | Update user |
| DELETE | `/api/users/[id]` | Delete user |

### Example API Calls

**Register User:**
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
```

**Login:**
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'
```

**Get All Users:**
```bash
curl http://localhost:3000/api/users
```

## 🏗️ Project Structure

```
simple-login-crud/
├── app/
│   ├── api/
│   │   ├── auth/
│   │   │   ├── login/route.ts      # Login endpoint
│   │   │   └── register/route.ts   # Registration endpoint
│   │   └── users/
│   │       ├── route.ts            # Get all users
│   │       └── [id]/route.ts       # CRUD for single user
│   ├── dashboard/page.tsx          # User management UI
│   ├── page.tsx                    # Login/Register page
│   ├── layout.tsx                  # Root layout
│   └── globals.css                 # Styles
├── lib/
│   ├── mongodb.ts                  # Database connection
│   ├── userModel.ts                # User types
│   └── auth.ts                     # Password utilities
├── Dockerfile                      # Container image
├── docker-compose.yml              # Multi-container setup
└── package.json                    # Dependencies
```

## 🎯 How to Use

1. **Open the app** at http://localhost:3000
2. **Register** a new account with name, email, and password
3. **Login** with your credentials
4. **Dashboard** - View, edit, or delete users

## 🔒 Security Features

- Password hashing with bcryptjs (10 salt rounds)
- Input validation on client and server
- Passwords never returned in API responses

## 🛠️ Technologies

- **Frontend:** Next.js 14, React 18, TypeScript
- **Backend:** Next.js API Routes
- **Database:** MongoDB 7.0
- **Auth:** bcryptjs
- **Container:** Docker & Docker Compose

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | mongodb://mongo:27017/loginCrudDB |
| NODE_ENV | Environment | production |
| PORT | Application port | 3000 |

## 🐛 Troubleshooting

**Port 3000 already in use:**
```bash
# Change port in docker-compose.yml to "3001:3000"
```

**MongoDB connection error:**
```bash
docker-compose down -v
docker-compose up --build
```

**Build fails:**
```bash
docker-compose build --no-cache
```

---

Built with ❤️ to demonstrate CRUD operations, authentication, and Docker containerization.
