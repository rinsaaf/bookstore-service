/**
 * Swagger Configuration for Auth Module
 * Defines API documentation for authentication endpoints
 */

export const authSwaggerPaths = {
  '/api/auth/token': {
    post: {
      tags: ['Authentication'],
      summary: 'Generate JWT token',
      description: 'Generate a JWT token for API authentication. This is a simplified implementation for demonstration purposes.',
      responses: {
        '200': {
          description: 'Token generated successfully',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  success: {
                    type: 'boolean',
                    example: true,
                  },
                  message: {
                    type: 'string',
                    example: 'Token generated successfully',
                  },
                  data: {
                    type: 'object',
                    properties: {
                      token: {
                        type: 'string',
                        example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
                        description: 'JWT authentication token',
                      },
                      expiresIn: {
                        type: 'string',
                        example: '24h',
                        description: 'Token expiration time',
                      },
                    },
                  },
                },
              },
            },
          },
        },
        '500': {
          description: 'Server error',
          content: {
            'application/json': {
              schema: {
                type: 'object',
                properties: {
                  success: {
                    type: 'boolean',
                    example: false,
                  },
                  message: {
                    type: 'string',
                    example: 'Failed to generate token',
                  },
                  error: {
                    type: 'string',
                    example: 'JWT_SECRET not configured',
                  },
                },
              },
            },
          },
        },
      },
    },
  },
};
