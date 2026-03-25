import { Request, Response } from 'express';
import jwt from 'jsonwebtoken';

/**
 * Auth Controller
 * Handles authentication operations
 */
export class AuthController {
  /**
   * @swagger
   * @ApiOperation - Generate JWT token
   * @ApiDescription - Generate a JWT token for API authentication (simplified for demo)
   * @ApiTags - Authentication
   * @ApiResponse - 200: Token generated successfully
   * @ApiResponse - 500: Internal Server Error
   */
  async generateToken(_req: Request, res: Response): Promise<void> {
    try {
      const jwtSecret = process.env.JWT_SECRET;
      const jwtExpiresIn = process.env.JWT_EXPIRES_IN || '24h';

      if (!jwtSecret) {
        res.status(500).json({
          success: false,
          message: 'Server configuration error',
          error: 'JWT_SECRET not configured',
        });
        return;
      }

      // Generate token with default userId
      // In production, this would validate credentials first
      const payload = {
        userId: 'default-user-id',
      };

      const token = jwt.sign(payload, jwtSecret, {
        expiresIn: (jwtExpiresIn || '24h') as any,
      });

      res.status(200).json({
        success: true,
        message: 'Token generated successfully',
        data: {
          token,
          expiresIn: jwtExpiresIn,
        },
      });
    } catch (error: any) {
      console.error('Error in generateToken:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to generate token',
        error: error.message || 'Unknown error',
      });
    }
  }
}
