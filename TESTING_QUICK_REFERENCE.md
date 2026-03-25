# 🧪 Quick Testing Reference

## ✅ Test Results

**Current Status**: All tests passing! ✨

```
Test Suites: 2 passed, 2 total
Tests:       13 passed, 13 total
Coverage:    77.61% statements covered
```

## 🚀 Quick Commands

### Run All Tests
```bash
npm test
```
**Output**: Runs all tests with coverage report

### Run in Watch Mode
```bash
npm run test:watch
```
**Use case**: During development - auto-runs tests on file changes

### Run Specific Test File
```bash
npm test -- auth.test.ts
npm test -- book.test.ts
```

### Run with Verbose Output
```bash
npm test -- --verbose
```

---

## 📝 How to Write a Test

### 1. Basic Structure

```typescript
import request from 'supertest';
import app from '../src/app';

describe('Feature Name', () => {
  it('should do something', async () => {
    const response = await request(app)
      .post('/api/endpoint')
      .send({ data: 'value' });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
  });
});
```

### 2. Test with Authentication

```typescript
let authToken: string;

beforeAll(async () => {
  // Get token once for all tests
  const res = await request(app).post('/api/auth/token');
  authToken = res.body.data.token;
});

it('should access protected endpoint', async () => {
  const response = await request(app)
    .get('/api/books')
    .set('Authorization', `Bearer ${authToken}`);

  expect(response.status).toBe(200);
});
```

### 3. Test CRUD Operations

```typescript
describe('Book CRUD', () => {
  let bookId: string;

  it('should CREATE a book', async () => {
    const res = await request(app)
      .post('/api/books')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: 'Test Book',
        author: 'Test Author',
        year: 2024
      });

    expect(res.status).toBe(201);
    bookId = res.body.data.id;
  });

  it('should READ the book', async () => {
    const res = await request(app)
      .get(`/api/books/${bookId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
    expect(res.body.data.title).toBe('Test Book');
  });

  it('should UPDATE the book', async () => {
    const res = await request(app)
      .put(`/api/books/${bookId}`)
      .set('Authorization', `Bearer ${token}`)
      .send({ year: 2025 });

    expect(res.status).toBe(200);
    expect(res.body.data.year).toBe(2025);
  });

  it('should DELETE the book', async () => {
    const res = await request(app)
      .delete(`/api/books/${bookId}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.status).toBe(200);
  });
});
```

---

## 🎯 Common Test Scenarios

### Test Success Response
```typescript
expect(response.status).toBe(200);
expect(response.body).toEqual({
  success: true,
  message: 'Operation successful',
  data: expect.any(Object)
});
```

### Test Error Response
```typescript
expect(response.status).toBe(404);
expect(response.body).toEqual({
  success: false,
  message: expect.any(String),
  error: expect.any(String)
});
```

### Test Validation
```typescript
it('should reject invalid data', async () => {
  const res = await request(app)
    .post('/api/books')
    .set('Authorization', `Bearer ${token}`)
    .send({ title: '' }); // Invalid: empty title

  expect(res.status).toBe(400);
  expect(res.body.success).toBe(false);
});
```

### Test Pagination
```typescript
it('should paginate correctly', async () => {
  const res = await request(app)
    .get('/api/books?page=1&limit=5')
    .set('Authorization', `Bearer ${token}`);

  expect(res.body.pagination).toEqual({
    page: 1,
    limit: 5,
    total: expect.any(Number),
    totalPages: expect.any(Number)
  });
});
```

### Test Search/Filter
```typescript
it('should filter by genre', async () => {
  const res = await request(app)
    .get('/api/books?genre=Fiction')
    .set('Authorization', `Bearer ${token}`);

  res.body.data.forEach((book: any) => {
    expect(book.genre).toBe('Fiction');
  });
});
```

---

## 🔍 Jest Matchers Quick Reference

```typescript
// Equality
expect(value).toBe(expected)          // Exact match (===)
expect(value).toEqual(expected)       // Deep equality
expect(value).not.toBe(expected)      // Not equal

// Truthiness
expect(value).toBeTruthy()            // Any truthy value
expect(value).toBeFalsy()             // Any falsy value
expect(value).toBeNull()              // Null
expect(value).toBeUndefined()         // Undefined
expect(value).toBeDefined()           // Not undefined

// Numbers
expect(value).toBeGreaterThan(3)
expect(value).toBeGreaterThanOrEqual(3)
expect(value).toBeLessThan(5)
expect(value).toBeCloseTo(0.3)        // For floating point

// Strings
expect('string').toMatch(/pattern/)
expect('string').toContain('substring')

// Arrays/Objects
expect(array).toContain(item)
expect(array).toHaveLength(3)
expect(obj).toHaveProperty('key')
expect(obj).toHaveProperty('key', value)

// Exceptions
expect(() => fn()).toThrow()
expect(() => fn()).toThrow('error message')

// Async
await expect(promise).resolves.toBe(value)
await expect(promise).rejects.toThrow()
```

---

## 📊 Coverage Report

After running tests, view the coverage report:

```bash
# Run tests (generates coverage)
npm test

# Open coverage report in browser
open coverage/index.html
```

**Coverage shows**:
- Which lines were tested
- Which branches were tested
- Which functions were tested
- Overall coverage percentage

---

## 🐛 Debugging Tests

### See More Details
```bash
npm test -- --verbose
```

### Run Only Failed Tests
```bash
npm test -- --onlyFailures
```

### Run Specific Test by Name
```bash
npm test -- --testNamePattern="should create a book"
```

### Debug with Console
```typescript
it('debug test', async () => {
  const response = await request(app).get('/api/books');
  
  console.log('Status:', response.status);
  console.log('Body:', JSON.stringify(response.body, null, 2));
  
  expect(response.status).toBe(200);
});
```

---

## ✅ Test Checklist

When writing tests, ensure you test:

- ✅ **Success cases** - Happy path works
- ✅ **Authentication** - Protected endpoints require auth
- ✅ **Authorization** - Users can only access their data
- ✅ **Validation** - Invalid input is rejected
- ✅ **Edge cases** - Boundary values, empty strings, etc.
- ✅ **Error handling** - Proper error responses
- ✅ **Status codes** - Correct HTTP status codes
- ✅ **Response format** - Consistent response structure

---

## 📚 Example Test Suite

```typescript
describe('Book API', () => {
  let token: string;
  let bookId: string;

  beforeAll(async () => {
    const res = await request(app).post('/api/auth/token');
    token = res.body.data.token;
  });

  describe('POST /api/books', () => {
    it('✅ should create with valid data', async () => {
      const res = await request(app)
        .post('/api/books')
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'Book', author: 'Author', year: 2024 });
      
      expect(res.status).toBe(201);
      bookId = res.body.data.id;
    });

    it('❌ should fail without auth', async () => {
      const res = await request(app)
        .post('/api/books')
        .send({ title: 'Book', author: 'Author', year: 2024 });
      
      expect(res.status).toBe(401);
    });

    it('❌ should fail with invalid data', async () => {
      const res = await request(app)
        .post('/api/books')
        .set('Authorization', `Bearer ${token}`)
        .send({ title: '' }); // Missing required fields
      
      expect(res.status).toBe(400);
    });
  });

  describe('GET /api/books', () => {
    it('✅ should get all books', async () => {
      const res = await request(app)
        .get('/api/books')
        .set('Authorization', `Bearer ${token}`);
      
      expect(res.status).toBe(200);
      expect(Array.isArray(res.body.data)).toBe(true);
    });

    it('✅ should support pagination', async () => {
      const res = await request(app)
        .get('/api/books?page=1&limit=5')
        .set('Authorization', `Bearer ${token}`);
      
      expect(res.body.pagination.limit).toBe(5);
    });
  });

  describe('DELETE /api/books/:id', () => {
    it('✅ should delete book', async () => {
      const res = await request(app)
        .delete(`/api/books/${bookId}`)
        .set('Authorization', `Bearer ${token}`);
      
      expect(res.status).toBe(200);
    });

    it('❌ should fail for deleted book', async () => {
      const res = await request(app)
        .delete(`/api/books/${bookId}`)
        .set('Authorization', `Bearer ${token}`);
      
      expect(res.status).toBe(404);
    });
  });
});
```

---

## 🎓 Learn More

- **Full Guide**: See `TESTING_GUIDE.md` for comprehensive testing documentation
- **Jest Docs**: https://jestjs.io/
- **Supertest Docs**: https://github.com/visionmedia/supertest

---

**Happy Testing! All 13 tests passing! ✅**
