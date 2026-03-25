import swaggerJsdoc from 'swagger-jsdoc';
import { bookSwaggerPaths } from '../modules/book/swagger/book.swagger';
import { authSwaggerPaths } from '../modules/auth/swagger/auth.swagger';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Bookstore API',
      version: '1.0.0',
      description: 'A RESTful API for managing a bookstore with JWT authentication. This API allows you to perform CRUD operations on books.',
      contact: {
        name: 'API Support',
        email: 'support@bookstore.com',
      },
      license: {
        name: 'ISC',
        url: 'https://opensource.org/licenses/ISC',
      },
    },
    servers: [
      {
        url: 'http://localhost:3000',
        description: 'Development server',
      },
    ],
    paths: {
      ...authSwaggerPaths,
      ...bookSwaggerPaths,
    },
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'Enter your JWT token in the format: Bearer <token>',
        },
      },
      schemas: {
        Book: {
          type: 'object',
          required: ['title', 'author', 'year'],
          properties: {
            id: {
              type: 'string',
              description: 'Unique identifier (auto-generated)',
              example: 'clx1y2z3a0000abcdef123456',
            },
            title: {
              type: 'string',
              description: 'Book title',
              example: 'To Kill a Mockingbird',
            },
            author: {
              type: 'string',
              description: 'Book author',
              example: 'Harper Lee',
            },
            year: {
              type: 'integer',
              description: 'Publication year',
              example: 1960,
            },
            genre: {
              type: 'string',
              description: 'Book genre (optional)',
              example: 'Fiction',
              nullable: true,
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
              description: 'Creation timestamp',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
              description: 'Last update timestamp',
            },
          },
        },
        CreateBookDTO: {
          type: 'object',
          required: ['title', 'author', 'year'],
          properties: {
            title: {
              type: 'string',
              description: 'Book title',
              example: 'To Kill a Mockingbird',
            },
            author: {
              type: 'string',
              description: 'Book author',
              example: 'Harper Lee',
            },
            year: {
              type: 'integer',
              description: 'Publication year',
              example: 1960,
            },
            genre: {
              type: 'string',
              description: 'Book genre (optional)',
              example: 'Fiction',
            },
          },
        },
        UpdateBookDTO: {
          type: 'object',
          properties: {
            title: {
              type: 'string',
              description: 'Book title',
              example: 'To Kill a Mockingbird',
            },
            author: {
              type: 'string',
              description: 'Book author',
              example: 'Harper Lee',
            },
            year: {
              type: 'integer',
              description: 'Publication year',
              example: 1960,
            },
            genre: {
              type: 'string',
              description: 'Book genre',
              example: 'Fiction',
            },
          },
        },
        ApiResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              description: 'Operation status',
            },
            message: {
              type: 'string',
              description: 'Response message',
            },
            data: {
              description: 'Response data',
            },
          },
        },
        ErrorResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            message: {
              type: 'string',
              example: 'Error message',
            },
            error: {
              type: 'string',
              example: 'Detailed error description',
            },
          },
        },
      },
    },
    tags: [
      {
        name: 'Authentication',
        description: 'Authentication endpoints',
      },
      {
        name: 'Books',
        description: 'Book management endpoints',
      },
    ],
  },
  apis: [],
};

export const swaggerSpec = swaggerJsdoc(options);
