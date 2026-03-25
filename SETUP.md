# 🚀 Quick Setup Guide

Follow these steps to get your Bookstore API up and running:

## Step 1: Install Dependencies ✅
Already completed! Dependencies are installed in `node_modules/`.

## Step 2: Configure Environment Variables ✅
Environment file `.env` is already created with default settings:
- PORT: 3000
- DATABASE_URL: postgresql://postgres:postgres@localhost:5432/bookstore
- JWT_SECRET: bookstore-secret-key-2026-change-in-production

⚠️ **Important**: Update the DATABASE_URL with your PostgreSQL credentials if different.

## Step 3: Set Up PostgreSQL Database

### Option A: Using PostgreSQL locally

```bash
# 1. Login to PostgreSQL
psql -U postgres

# 2. Create the database
CREATE DATABASE bookstore;

# 3. Exit PostgreSQL
\q
```

### Option B: Using Docker (if you prefer)

```bash
docker run --name bookstore-postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=bookstore \
  -p 5432:5432 \
  -d postgres:15
```

## Step 4: Run Database Migrations

```bash
# Generate Prisma Client
npm run prisma:generate

# Run migrations to create the 'books' table
npm run prisma:migrate
```

When prompted for a migration name, enter: `init` or `initial_setup`

## Step 5: Seed the Database (Optional)

```bash
npm run prisma:seed
```

This creates 10 sample books for testing.

## Step 6: Start the Application

### Development Mode (recommended for testing):
```bash
npm run dev
```

### Production Mode:
```bash
npm run build
npm start
```

## Step 7: Test the API

Once the server is running, you'll see:
```
📍 Server running on: http://localhost:3000
📚 API Endpoint: http://localhost:3000/api
📖 API Documentation: http://localhost:3000/api-docs
🏥 Health Check: http://localhost:3000/health
```

### Quick Test Commands:

1. **Check health**:
```bash
curl http://localhost:3000/health
```

2. **Generate auth token**:
```bash
curl -X POST http://localhost:3000/api/auth/token
```

3. **Get all books** (replace `<token>` with your actual token):
```bash
curl -X GET http://localhost:3000/api/books \
  -H "Authorization: Bearer <token>"
```

4. **Open Swagger UI** (easiest way to test):
Open browser: http://localhost:3000/api-docs

## Step 8: Run Tests (Optional)

```bash
npm test
```

## 🎯 Next Steps After Setup

1. ✅ Visit http://localhost:3000/api-docs to explore the API with Swagger UI
2. ✅ Generate a token from `/api/auth/token`
3. ✅ Click "Authorize" in Swagger and enter: `Bearer <your-token>`
4. ✅ Test all endpoints interactively
5. ✅ Check the README.md for detailed API documentation

## 🔧 Troubleshooting

### Database Connection Error
- Verify PostgreSQL is running: `pg_isready`
- Check DATABASE_URL in `.env` matches your PostgreSQL credentials
- Ensure the database `bookstore` exists

### Port Already in Use
- Change PORT in `.env` to a different port (e.g., 3001)
- Or kill the process using port 3000

### Prisma Client Errors
- Run: `npm run prisma:generate`
- Delete `node_modules` and run `npm install` again

---

**Ready to code! 🎉**
