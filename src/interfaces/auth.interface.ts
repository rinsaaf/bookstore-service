import { Request } from 'express';

/**
 * Authentication token response
 */
export interface IAuthToken {
  token: string;
  expiresIn: string;
}

/**
 * JWT token payload
 */
export interface ITokenPayload {
  userId: string;
  iat?: number;
  exp?: number;
}

/**
 * Authenticated request interface (extends Express Request)
 */
export interface IAuthRequest extends Request {
  user?: ITokenPayload;
}
