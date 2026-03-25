import { Router } from 'express';
import { AuthController } from './auth.controller';

/**
 * Auth Module
 * Configures and exports authentication routes
 */
export class AuthModule {
  public router: Router;
  private controller: AuthController;

  constructor() {
    this.router = Router();
    this.controller = new AuthController();
    this.initializeRoutes();
  }

  /**
   * Initialize authentication routes
   */
  private initializeRoutes(): void {
    /**
     * @openapi
     * /api/auth/token:
     *   post:
     *     tags:
     *       - Authentication
     *     summary: Generate JWT token
     *     description: Generate a JWT token for API authentication. This is a simplified implementation for demonstration purposes.
     *     responses:
     *       200:
     *         description: Token generated successfully
     *         content:
     *           application/json:
     *             schema:
     *               type: object
     *               properties:
     *                 success:
     *                   type: boolean
     *                   example: true
     *                 message:
     *                   type: string
     *                   example: Token generated successfully
     *                 data:
     *                   type: object
     *                   properties:
     *                     token:
     *                       type: string
     *                       example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
     *                     expiresIn:
     *                       type: string
     *                       example: 24h
     *       500:
     *         description: Server error
     */
    this.router.post('/token', this.controller.generateToken.bind(this.controller));
  }

  /**
   * Get the configured router
   */
  public getRouter(): Router {
    return this.router;
  }
}
