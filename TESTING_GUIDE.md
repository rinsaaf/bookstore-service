# 🧪 Testing Guide - Jest API Testing

Complete guide for testing the Bookstore API using Jest and Supertest.

## 📋 Table of Contents

1. [Quick Start](#quick-start)
2. [Test Structure](#test-structure)
3. [Running Tests](#running-tests)
4. [Writing Tests](#writing-tests)
5. [Testing Layers](#testing-layers)
6. [Best Practices](#best-practices)
7. [Common Patterns](#common-patterns)
8. [Troubleshooting](#troubleshooting)

---

## 🚀 Quick Start

### Run All Tests

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm run test:watch
```

### Run Tests with Coverage

```bash
npm test

# Coverage report will be in coverage/index.html
open coverage/index.html
```

### Run Specific Test File

```bash
npm test -- auth.test.ts
npm test -- book.test.ts
```

### Run Specific Test Suite

```bash
npm test -- --testNamePattern="Authentication Endpoints"
npm test -- --testNamePattern="Book Endpoints"
```

---

## 📁 Test Structure

```
tests/
├── setup.ts           # Global test setup
├── auth.test.ts       # Authentication tests
├── book.test.ts       # Book module tests
└── helpers/           # Test utilities (optional)
    ├── factories.ts   # Test data factories
    └── utils.ts       # Test helper functions
```

### Current Test Files

**`tests/setup.ts`** - Global setup and teardown
```typescript
import 'reflect-metadata';

beforeAll(() => {
  // Setup code before all tests
  // e.g., initialize test database
});

afterAll(() => {
  // Cleanup code after all tests
  // e.g., close database connections
});
```

**`tests/auth.test.ts`** - Authentication endpoint tests

**`tests/book.test.ts`** - Book CRUD operation tests

---

## 🏃 Running Tests

### All Commands

| Command | Description |
|---------|-------------|
| `npm test` | Run all tests with coverage |
| `npm run test:watch` | Run tests in watch mode |
| `npm test -- --verbose` | Run with detailed output |
| `npm test -- --silent` | Run with minimal output |
| `npm test -- auth.test.ts` | Run specific file |
| `npm test -- --coverage` | Generate coverage report |

### Watch Mode Tips

In watch mode, press:
- `a` - Run all tests
- `f` - Run only failed tests
- `p` - Filter by filename pattern
- `t` - Filter by test name pattern
- `q` - Quit watch mode

---

## ✍️ Writing Tests

### Basic Test Structure

```typescript
import request from 'supertest';
import app from '../src/app';

describe('Feature Name', () => {
  // Setup before all tests in this describe block
  beforeAll(async () => {
    // Runs once before all tests
  });

  // Setup before each test
  beforeEach(async () => {
    // Runs before each test
  });

  // Cleanup after each test
  afterEach(async () => {
    // Runs after each test
  });

  // Cleanup after all tests
  afterAll(async () => {
    // Runs once after all tests
  });

  describe('Specific endpoint', () => {
    it('should do something specific', async () => {
      const response = await request(app)
        .get('/api/endpoint')
        .set('Authorization', 'Bearer token')
        .send({ data: 'value' });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
    });
  });
});
```

### Example: Testing Authentication

```typescript
import request from 'supertest';
import app from '../src/app';

describe('Authentication Endpoints', () => {
  describe('POST /api/auth/token', () => {
    it('should generate a JWT token successfully', async () => {
      const response = await request(app).post('/api/auth/token');

      // Assert status code
      expect(response.status).toBe(200);
      
      // Assert response structure
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('message', 'Token generated successfully');
      
      // Assert data properties
      expect(response.body.data).toHaveProperty('token');
      expect(response.body.data).toHaveProperty('expiresIn');
      
      // Assert data types
      expect(typeof response.body.data.token).toBe('string');
    });

    it('should return valid JWT format', async () => {
      const response = await request(app).post('/api/auth/token');
      const token = response.body.data.token;

      // JWT tokens have 3 parts separated by dots
      expect(token.split('.')).toHaveLength(3);
    });
  });
});
```

### Example: Testing Book CRUD

```typescript
import request from 'supertest';
import app from '../src/app';

let authToken: string;
let createdBookId: string;

beforeAll(async () => {
  // Get auth token for authenticated requests
  const authResponse = await request(app).post('/api/auth/token');
  authToken = authResponse.body.data.token;
});

describe('Book Endpoints', () => {
  describe('POST /api/books', () => {
    it('should create a new book with valid data', async () => {
      const newBook = {
        title: 'Test Book',
        author: 'Test Author',
        year: 2024,
        genre: 'Fiction',
      };

      const response = await request(app)
        .post('/api/books')
        .set('Authorization', `Bearer ${authToken}`)
        .send(newBook);

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(newBook.title);
      expect(response.body.data.author).toBe(newBook.author);

      // Save ID for later tests
      createdBookId = response.body.data.id;
    });

    it('should fail without authentication', async () => {
      const response = await request(app)
        .post('/api/books')
        .send({ title: 'Book', author: 'Author', year: 2024 });

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });

    it('should validate required fields', async () => {
      const invalidBook = {
        title: '', // Empty title (invalid)
        author: 'Test Author',
        // year is missing (required)
      };

      const response = await request(app)
        .post('/api/books')
        .set('Authorization', `Bearer ${authToken}`)
        .send(invalidBook);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/books', () => {
    it('should get all books with pagination', async () => {
      const response = await request(app)
        .get('/api/books?page=1&limit=5')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.pagination).toEqual({
        page: 1,
        limit: 5,
        total: expect.any(Number),
        totalPages: expect.any(Number),
      });
    });

    it('should filter by search term', async () => {
      const response = await request(app)
        .get('/api/books?search=Test')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      // All books should contain "Test" in title or author
      response.body.data.forEach((book: any) => {
        const hasSearchTerm = 
          book.title.includes('Test') || 
          book.author.includes('Test');
        expect(hasSearchTerm).toBe(true);
      });
    });
  });

  describe('GET /api/books/:id', () => {
    it('should get a book by ID', async () => {
      const response = await request(app)
        .get(`/api/books/${createdBookId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.data.id).toBe(createdBookId);
    });

    it('should return 404 for non-existent book', async () => {
      const response = await request(app)
        .get('/api/books/non-existent-id')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(404);
      expect(response.body.message).toContain('not found');
    });
  });

  describe('PUT /api/books/:id', () => {
    it('should update a book', async () => {
      const updateData = {
        title: 'Updated Title',
        year: 2025,
      };

      const response = await request(app)
        .put(`/api/books/${createdBookId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(updateData);

      expect(response.status).toBe(200);
      expect(response.body.data.title).toBe(updateData.title);
      expect(response.body.data.year).toBe(updateData.year);
    });

    it('should support partial updates', async () => {
      const response = await request(app)
        .put(`/api/books/${createdBookId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ genre: 'Updated Genre' });

      expect(response.status).toBe(200);
      expect(response.body.data.genre).toBe('Updated Genre');
    });
  });

  describe('DELETE /api/books/:id', () => {
    it('should delete a book', async () => {
      const response = await request(app)
        .delete(`/api/books/${createdBookId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
    });

    it('should return 404 for already deleted book', async () => {
      const response = await request(app)
        .delete(`/api/books/${createdBookId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(404);
    });
  });
});
```

---

## 🧱 Testing Layers

### 1. Integration Tests (E2E)

Test the full request-response cycle through the API.

**What to test**:
- ✅ HTTP status codes
- ✅ Response structure
- ✅ Authentication/Authorization
- ✅ Input validation
- ✅ Business logic flow
- ✅ Database interactions

**Example**:
```typescript
describe('Book Creation Flow', () => {
  it('should create, retrieve, update, and delete a book', async () => {
    // 1. Create
    const createRes = await request(app)
      .post('/api/books')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Test', author: 'Author', year: 2024 });
    expect(createRes.status).toBe(201);

    // 2. Retrieve
    const getRes = await request(app)
      .get(`/api/books/${createRes.body.data.id}`)
      .set('Authorization', `Bearer ${token}`);
    expect(getRes.status).toBe(200);

    // 3. Update
    const updateRes = await request(app)
      .put(`/api/books/${createRes.body.data.id}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ year: 2025 });
    expect(updateRes.status).toBe(200);

    // 4. Delete
    const deleteRes = await request(app)
      .delete(`/api/books/${createRes.body.data.id}`)
      .set('Authorization', `Bearer ${token}`);
    expect(deleteRes.status).toBe(200);
  });
});
```

### 2. Unit Tests (Services)

Test business logic in isolation.

**Example**:
```typescript
import { BookService } from '../src/modules/book/book.service';
import { BookRepository } from '../src/modules/book/book.repository';

// Mock the repository
jest.mock('../src/modules/book/book.repository');

describe('BookService', () => {
  let service: BookService;
  let mockRepository: jest.Mocked<BookRepository>;

  beforeEach(() => {
    mockRepository = {
      findAll: jest.fn(),
      findById: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    } as any;

    service = new BookService();
    (service as any).repository = mockRepository;
  });

  describe('getAllBooks', () => {
    it('should return books with pagination', async () => {
      const mockBooks = [
        { id: '1', title: 'Book 1', author: 'Author 1', year: 2024 },
        { id: '2', title: 'Book 2', author: 'Author 2', year: 2024 },
      ];

      mockRepository.findAll.mockResolvedValue({
        books: mockBooks,
        total: 2,
      });

      const result = await service.getAllBooks({ page: 1, limit: 10 });

      expect(result.books).toEqual(mockBooks);
      expect(result.pagination.total).toBe(2);
      expect(result.pagination.totalPages).toBe(1);
    });
  });

  describe('getBookById', () => {
    it('should throw error when book not found', async () => {
      mockRepository.findById.mockResolvedValue(null);

      await expect(service.getBookById('invalid-id'))
        .rejects
        .toThrow('Book not found');
    });
  });
});
```

### 3. Unit Tests (Repository)

Test database operations.

**Example**:
```typescript
import { BookRepository } from '../src/modules/book/book.repository';
import { PrismaClient } from '@prisma/client';

jest.mock('@prisma/client');

describe('BookRepository', () => {
  let repository: BookRepository;
  let mockPrisma: jest.Mocked<PrismaClient>;

  beforeEach(() => {
    mockPrisma = {
      book: {
        findMany: jest.fn(),
        findUnique: jest.fn(),
        create: jest.fn(),
        update: jest.fn(),
        delete: jest.fn(),
        count: jest.fn(),
      },
    } as any;

    repository = new BookRepository();
    (repository as any).prisma = mockPrisma;
  });

  describe('findAll', () => {
    it('should return paginated books', async () => {
      const mockBooks = [{ id: '1', title: 'Test' }];
      mockPrisma.book.count.mockResolvedValue(1);
      mockPrisma.book.findMany.mockResolvedValue(mockBooks as any);

      const result = await repository.findAll({ page: 1, limit: 10 });

      expect(result.books).toEqual(mockBooks);
      expect(result.total).toBe(1);
    });
  });
});
```

---

## ✅ Best Practices

### 1. Test Isolation

Each test should be independent:

```typescript
describe('Book Tests', () => {
  let testBookId: string;

  beforeEach(async () => {
    // Create fresh test data for each test
    const response = await request(app)
      .post('/api/books')
      .set('Authorization', `Bearer ${token}`)
      .send({ title: 'Test', author: 'Author', year: 2024 });
    
    testBookId = response.body.data.id;
  });

  afterEach(async () => {
    // Clean up after each test
    await request(app)
      .delete(`/api/books/${testBookId}`)
      .set('Authorization', `Bearer ${token}`);
  });

  it('test 1', () => { /* uses testBookId */ });
  it('test 2', () => { /* uses testBookId */ });
});
```

### 2. Descriptive Test Names

```typescript
// ❌ Bad
it('test 1', () => {});

// ✅ Good
it('should return 404 when book does not exist', () => {});
it('should require authentication for book creation', () => {});
it('should validate year is between 1000 and current year', () => {});
```

### 3. Arrange-Act-Assert Pattern

```typescript
it('should create a book', async () => {
  // Arrange - Set up test data
  const bookData = {
    title: 'Test Book',
    author: 'Test Author',
    year: 2024,
  };

  // Act - Perform the action
  const response = await request(app)
    .post('/api/books')
    .set('Authorization', `Bearer ${token}`)
    .send(bookData);

  // Assert - Verify the result
  expect(response.status).toBe(201);
  expect(response.body.data.title).toBe(bookData.title);
});
```

### 4. Test Edge Cases

```typescript
describe('Book year validation', () => {
  it('should accept valid year', async () => { /* ... */ });
  it('should reject year below 1000', async () => { /* ... */ });
  it('should reject year in future', async () => { /* ... */ });
  it('should reject non-numeric year', async () => { /* ... */ });
  it('should reject missing year', async () => { /* ... */ });
});
```

### 5. Use Test Helpers

```typescript
// tests/helpers/auth.ts
export async function getAuthToken(): Promise<string> {
  const response = await request(app).post('/api/auth/token');
  return response.body.data.token;
}

// tests/helpers/factories.ts
export function createTestBook(overrides = {}) {
  return {
    title: 'Test Book',
    author: 'Test Author',
    year: 2024,
    genre: 'Fiction',
    ...overrides,
  };
}

// In tests
import { getAuthToken } from './helpers/auth';
import { createTestBook } from './helpers/factories';

const token = await getAuthToken();
const bookData = createTestBook({ year: 2025 });
```

---

## 🔍 Common Patterns

### Testing Pagination

```typescript
it('should paginate results correctly', async () => {
  const response = await request(app)
    .get('/api/books?page=2&limit=5')
    .set('Authorization', `Bearer ${token}`);

  expect(response.body.pagination).toEqual({
    page: 2,
    limit: 5,
    total: expect.any(Number),
    totalPages: expect.any(Number),
  });

  expect(response.body.data.length).toBeLessThanOrEqual(5);
});
```

### Testing Filtering

```typescript
it('should filter by genre', async () => {
  const response = await request(app)
    .get('/api/books?genre=Fiction')
    .set('Authorization', `Bearer ${token}`);

  expect(response.status).toBe(200);
  response.body.data.forEach((book: any) => {
    expect(book.genre).toBe('Fiction');
  });
});
```

### Testing Search

```typescript
it('should search by title and author', async () => {
  const response = await request(app)
    .get('/api/books?search=Harry')
    .set('Authorization', `Bearer ${token}`);

  expect(response.status).toBe(200);
  response.body.data.forEach((book: any) => {
    const matchesSearch = 
      book.title.toLowerCase().includes('harry') ||
      book.author.toLowerCase().includes('harry');
    expect(matchesSearch).toBe(true);
  });
});
```

### Testing Error Responses

```typescript
it('should return proper error format', async () => {
  const response = await request(app)
    .get('/api/books/invalid-id')
    .set('Authorization', `Bearer ${token}`);

  expect(response.status).toBe(404);
  expect(response.body).toEqual({
    success: false,
    message: expect.any(String),
    error: expect.any(String),
  });
});
```

---

## 🔧 Troubleshooting

### Tests Failing with Database Errors

**Problem**: Tests fail because of database connection issues

**Solution**: Use a test database
```typescript
// tests/setup.ts
beforeAll(async () => {
  // Set test database URL
  process.env.DATABASE_URL = 'postgresql://localhost:5432/bookstore_test';
});
```

### Port Already in Use

**Problem**: `EADDRINUSE: address already in use`

**Solution**: Don't run the server during tests. Supertest handles it.

```typescript
// ❌ Don't do this
app.listen(3000);

// ✅ Just export the app
export default app;
```

### Timeout Errors

**Problem**: Tests timeout

**Solution**: Increase timeout for slow operations
```typescript
it('should handle slow operation', async () => {
  // Test code
}, 10000); // 10 second timeout
```

### Authentication Issues

**Problem**: 401 errors in tests

**Solution**: Check token expiration and generation
```typescript
beforeAll(async () => {
  const response = await request(app).post('/api/auth/token');
  console.log('Token:', response.body.data.token); // Debug
  authToken = response.body.data.token;
});
```

---

## 📊 Coverage Goals

Aim for these coverage targets:

- **Statements**: 80%+
- **Branches**: 75%+
- **Functions**: 80%+
- **Lines**: 80%+

View coverage report:
```bash
npm test
open coverage/index.html
```

---

## 📝 Quick Reference

### Supertest HTTP Methods

```typescript
request(app).get('/path')      // GET request
request(app).post('/path')     // POST request
request(app).put('/path')      // PUT request
request(app).delete('/path')   // DELETE request
request(app).patch('/path')    // PATCH request
```

### Setting Headers

```typescript
.set('Authorization', 'Bearer token')
.set('Content-Type', 'application/json')
.set('Accept', 'application/json')
```

### Sending Data

```typescript
.send({ key: 'value' })           // Send JSON
.send('raw data')                 // Send raw data
.query({ param: 'value' })        // Query parameters
```

### Jest Matchers

```typescript
expect(value).toBe(expected)
expect(value).toEqual(expected)
expect(value).toHaveProperty('key')
expect(array).toContain(item)
expect(array).toHaveLength(3)
expect(fn).toThrow()
expect(value).toBeTruthy()
expect(value).toBeFalsy()
expect(value).toBeGreaterThan(5)
expect(value).toMatch(/regex/)
```

---

**Happy Testing! 🎉**

Your tests ensure the API works correctly and catches bugs early!
