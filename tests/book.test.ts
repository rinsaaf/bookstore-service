import request from 'supertest';
import app from '../src/app';

let authToken: string;
let createdBookId: string;

beforeAll(async () => {
  // Generate authentication token for tests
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
        genre: 'Test Genre',
      };

      const response = await request(app)
        .post('/api/books')
        .set('Authorization', `Bearer ${authToken}`)
        .send(newBook);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('message', 'Book created successfully');
      expect(response.body.data).toHaveProperty('id');
      expect(response.body.data.title).toBe(newBook.title);
      expect(response.body.data.author).toBe(newBook.author);
      expect(response.body.data.year).toBe(newBook.year);

      createdBookId = response.body.data.id;
    });

    it('should fail to create book without authentication', async () => {
      const newBook = {
        title: 'Test Book',
        author: 'Test Author',
        year: 2024,
      };

      const response = await request(app).post('/api/books').send(newBook);

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('success', false);
    });

    it('should fail to create book with invalid data', async () => {
      const invalidBook = {
        title: '',
        author: 'Test Author',
      };

      const response = await request(app)
        .post('/api/books')
        .set('Authorization', `Bearer ${authToken}`)
        .send(invalidBook);

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('success', false);
    });
  });

  describe('GET /api/books', () => {
    it('should get all books with authentication', async () => {
      const response = await request(app)
        .get('/api/books')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('message', 'Books retrieved successfully');
      expect(response.body).toHaveProperty('data');
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body).toHaveProperty('pagination');
    });

    it('should support pagination', async () => {
      const response = await request(app)
        .get('/api/books?page=1&limit=5')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body.pagination.page).toBe(1);
      expect(response.body.pagination.limit).toBe(5);
    });

    it('should fail without authentication', async () => {
      const response = await request(app).get('/api/books');

      expect(response.status).toBe(401);
      expect(response.body).toHaveProperty('success', false);
    });
  });

  describe('GET /api/books/:id', () => {
    it('should get a book by ID', async () => {
      const response = await request(app)
        .get(`/api/books/${createdBookId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data).toHaveProperty('id', createdBookId);
    });

    it('should return 404 for non-existent book', async () => {
      const response = await request(app)
        .get('/api/books/non-existent-id')
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('success', false);
    });
  });

  describe('PUT /api/books/:id', () => {
    it('should update a book with valid data', async () => {
      const updateData = {
        title: 'Updated Test Book',
        year: 2025,
      };

      const response = await request(app)
        .put(`/api/books/${createdBookId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(updateData);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data.title).toBe(updateData.title);
      expect(response.body.data.year).toBe(updateData.year);
    });

    it('should return 404 for non-existent book', async () => {
      const response = await request(app)
        .put('/api/books/non-existent-id')
        .set('Authorization', `Bearer ${authToken}`)
        .send({ title: 'Updated' });

      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('success', false);
    });
  });

  describe('DELETE /api/books/:id', () => {
    it('should delete a book by ID', async () => {
      const response = await request(app)
        .delete(`/api/books/${createdBookId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body).toHaveProperty('message', 'Book deleted successfully');
    });

    it('should return 404 when deleting non-existent book', async () => {
      const response = await request(app)
        .delete(`/api/books/${createdBookId}`)
        .set('Authorization', `Bearer ${authToken}`);

      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('success', false);
    });
  });
});
