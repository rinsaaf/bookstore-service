# 📚 Bookstore API

A RESTful API for managing a bookstore application built with Node.js, Express, TypeScript, and PostgreSQL. The API provides CRUD operations for books with JWT authentication, input validation, comprehensive Swagger documentation, and unit tests.

## ✨ Features

- ✅ **Full CRUD Operations** - Create, Read, Update, Delete books
- ✅ **TypeScript** - Type-safe development with interfaces
- ✅ **JWT Authentication** - Secure API endpoints with Bearer tokens
- ✅ **Input Validation** - Request validation using express-validator
- ✅ **Swagger/OpenAPI Documentation** - Interactive API documentation at `/api-docs`
- ✅ **PostgreSQL Database** - Reliable data persistence with Prisma ORM
- ✅ **Pagination & Filtering** - Efficient data retrieval
- ✅ **Unit Tests** - Comprehensive test coverage with Jest
- ✅ **Error Handling** - Standardized error responses
- ✅ **Database Seeding** - Pre-populated sample data

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT (jsonwebtoken)
- **Validation**: express-validator
- **Documentation**: Swagger/OpenAPI (swagger-ui-express, swagger-jsdoc)
- **Testing**: Jest + Supertest

## 📋 Prerequisites

Before running this application, ensure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **PostgreSQL** (v12 or higher)

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/rinsaaf/bookstore-service.git
cd bookstore-service
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Environment Variables

Create a `.env` file in the root directory (or copy from `.env.example`):

```bash
cp .env.example .env
```

Update the `.env` file with your configuration:

```env
# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
DATABASE_URL="postgresql://username:password@localhost:5432/bookstore?schema=public"

# JWT Configuration
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="24h"

# API Configuration
API_PREFIX="/api"
```

### 4. Set Up the Database

#### Create PostgreSQL Database

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE bookstore;

# Exit PostgreSQL
\q
```

#### Run Prisma Migrations

```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations to create tables
npm run prisma:migrate
```

#### Seed the Database (Optional)

Populate the database with sample book data:

```bash
npm run prisma:seed
```

This will create 10 sample books in the database.

### 5. Run the Application

#### Development Mode (with hot reload)

```bash
npm run dev
```

#### Production Mode

```bash
# Build the TypeScript code
npm run build

# Start the server
npm start
```

The server will start on `http://localhost:3000`

## 📖 API Documentation

### Interactive Swagger Documentation

Once the server is running, visit:

**📖 Swagger UI**: http://localhost:3000/api-docs

The Swagger UI provides:
- Interactive API testing
- Request/response schemas
- Authentication testing
- Example requests

### API Endpoints Overview

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/health` | Health check | No |
| POST | `/api/auth/token` | Generate JWT token | No |
| GET | `/api/books` | Get all books (with pagination) | Yes |
| GET | `/api/books/:id` | Get book by ID | Yes |
| POST | `/api/books` | Create new book | Yes |
| PUT | `/api/books/:id` | Update book | Yes |
| DELETE | `/api/books/:id` | Delete book | Yes |

## 🔐 Authentication

All book endpoints require JWT authentication.

### Step 1: Generate a Token

**Request:**
```bash
curl -X POST http://localhost:3000/api/auth/token
```

**Response:**
```json
{
  "success": true,
  "message": "Token generated successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "expiresIn": "24h"
  }
}
```

### Step 2: Use the Token

Include the token in the `Authorization` header for all protected endpoints:

```bash
Authorization: Bearer <your-token>
```

## 📝 API Usage Examples

### 1. Generate Authentication Token

```bash
curl -X POST http://localhost:3000/api/auth/token
```

### 2. Get All Books

```bash
curl -X GET "http://localhost:3000/api/books?page=1&limit=10" \
  -H "Authorization: Bearer <your-token>"
```

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10, max: 100)
- `search` (optional): Search by title or author
- `genre` (optional): Filter by genre

**Response:**
```json
{
  "success": true,
  "message": "Books retrieved successfully",
  "data": [
    {
      "id": "clx1y2z3a0000abcdef123456",
      "title": "To Kill a Mockingbird",
      "author": "Harper Lee",
      "year": 1960,
      "genre": "Fiction",
      "createdAt": "2026-03-25T10:00:00.000Z",
      "updatedAt": "2026-03-25T10:00:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "totalPages": 5
  }
}
```

### 3. Get Book by ID

```bash
curl -X GET "http://localhost:3000/api/books/<book-id>" \
  -H "Authorization: Bearer <your-token>"
```

**Response:**
```json
{
  "success": true,
  "message": "Book retrieved successfully",
  "data": {
    "id": "clx1y2z3a0000abcdef123456",
    "title": "To Kill a Mockingbird",
    "author": "Harper Lee",
    "year": 1960,
    "genre": "Fiction",
    "createdAt": "2026-03-25T10:00:00.000Z",
    "updatedAt": "2026-03-25T10:00:00.000Z"
  }
}
```

### 4. Create a New Book

```bash
curl -X POST "http://localhost:3000/api/books" \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "year": 1925,
    "genre": "Fiction"
  }'
```

**Required Fields:**
- `title` (string, 1-255 characters)
- `author` (string, 1-255 characters)
- `year` (integer, 1000 - current year + 1)

**Optional Fields:**
- `genre` (string, max 100 characters)

**Response:**
```json
{
  "success": true,
  "message": "Book created successfully",
  "data": {
    "id": "clx1y2z3a0001abcdef123457",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "year": 1925,
    "genre": "Fiction",
    "createdAt": "2026-03-25T10:30:00.000Z",
    "updatedAt": "2026-03-25T10:30:00.000Z"
  }
}
```

### 5. Update a Book

```bash
curl -X PUT "http://localhost:3000/api/books/<book-id>" \
  -H "Authorization: Bearer <your-token>" \
  -H "Content-Type: application/json" \
  -d '{
    "year": 1926,
    "genre": "Classic Fiction"
  }'
```

**Note**: All fields are optional for updates (partial updates supported).

**Response:**
```json
{
  "success": true,
  "message": "Book updated successfully",
  "data": {
    "id": "clx1y2z3a0001abcdef123457",
    "title": "The Great Gatsby",
    "author": "F. Scott Fitzgerald",
    "year": 1926,
    "genre": "Classic Fiction",
    "createdAt": "2026-03-25T10:30:00.000Z",
    "updatedAt": "2026-03-25T10:35:00.000Z"
  }
}
```

### 6. Delete a Book

```bash
curl -X DELETE "http://localhost:3000/api/books/<book-id>" \
  -H "Authorization: Bearer <your-token>"
```

**Response:**
```json
{
  "success": true,
  "message": "Book deleted successfully",
  "data": {
    "id": "clx1y2z3a0001abcdef123457"
  }
}
```

## 🧪 Testing

The project includes comprehensive unit and integration tests using Jest and Supertest.

### Run All Tests

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm run test:watch
```

### Test Coverage

The test suite covers:
- ✅ Authentication (token generation)
- ✅ CRUD operations (create, read, update, delete)
- ✅ Input validation
- ✅ Authorization checks
- ✅ Error handling
- ✅ Pagination

## 📁 Project Structure

```
bookstore-service/
├── src/
│   ├── controllers/           # Request handlers
│   │   ├── book.controller.ts
│   │   └── auth.controller.ts
│   ├── middlewares/           # Middleware functions
│   │   ├── auth.middleware.ts
│   │   ├── validation.middleware.ts
│   │   └── error.middleware.ts
│   ├── routes/                # API routes
│   │   ├── book.routes.ts
│   │   └── auth.routes.ts
│   ├── validators/            # Input validation
│   │   └── book.validator.ts
│   ├── interfaces/            # TypeScript interfaces
│   │   ├── book.interface.ts
│   │   ├── auth.interface.ts
│   │   ├── response.interface.ts
│   │   └── index.ts
│   ├── config/                # Configuration files
│   │   └── swagger.config.ts
│   ├── utils/                 # Utility functions
│   │   └── response.ts
│   ├── app.ts                 # Express app setup
│   └── server.ts              # Server entry point
├── prisma/
│   ├── schema.prisma          # Database schema
│   └── seed.ts                # Database seed data
├── tests/                     # Test files
│   ├── setup.ts
│   ├── auth.test.ts
│   └── book.test.ts
├── .env                       # Environment variables
├── .env.example               # Environment template
├── .gitignore
├── package.json
├── tsconfig.json              # TypeScript configuration
├── jest.config.js             # Jest configuration
└── README.md
```

## 🗄️ Database Schema

### Book Model

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| id | String (CUID) | Yes | Unique identifier (auto-generated) |
| title | String | Yes | Book title |
| author | String | Yes | Book author |
| year | Integer | Yes | Publication year |
| genre | String | No | Book genre (optional) |
| createdAt | DateTime | Yes | Creation timestamp (auto-generated) |
| updatedAt | DateTime | Yes | Last update timestamp (auto-generated) |

## 🔧 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build TypeScript to JavaScript |
| `npm start` | Start production server |
| `npm test` | Run all tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run prisma:generate` | Generate Prisma Client |
| `npm run prisma:migrate` | Run database migrations |
| `npm run prisma:seed` | Seed database with sample data |
| `npm run prisma:studio` | Open Prisma Studio (database GUI) |

## ⚠️ Error Responses

All errors follow a standardized format:

```json
{
  "success": false,
  "message": "Error type",
  "error": "Detailed error message"
}
```

### Common HTTP Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST |
| 400 | Bad Request | Validation error |
| 401 | Unauthorized | Missing or invalid token |
| 404 | Not Found | Resource doesn't exist |
| 500 | Internal Server Error | Server error |

## 🎯 API Response Format

### Success Response

```json
{
  "success": true,
  "message": "Operation successful",
  "data": { ... }
}
```

### Paginated Response

```json
{
  "success": true,
  "message": "Data retrieved successfully",
  "data": [ ... ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "totalPages": 5
  }
}
```

### Error Response

```json
{
  "success": false,
  "message": "Operation failed",
  "error": "Detailed error description"
}
```

## 🔒 Security Features

- ✅ **JWT Authentication** - Token-based authentication
- ✅ **Input Validation** - All inputs validated with express-validator
- ✅ **CORS Enabled** - Cross-origin resource sharing configured
- ✅ **Environment Variables** - Sensitive data in .env files
- ✅ **Error Handling** - Standardized error responses without exposing system details

## 🚧 Development Tips

### Using Prisma Studio

Prisma Studio provides a web-based GUI for viewing and editing database records:

```bash
npm run prisma:studio
```

Visit: http://localhost:5555

### Database Migrations

After modifying `prisma/schema.prisma`:

```bash
npm run prisma:migrate
```

### Viewing Logs

The application logs important events to the console. In production, consider using a logging service.

## 📄 License

ISC

## 👤 Author

**rinsaaf**
- GitHub: [@rinsaaf](https://github.com/rinsaaf)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Support

For support, email support@bookstore.com or open an issue in the GitHub repository.

---

**Happy Coding! 📚✨**