/**
 * Standard API response interface
 */
export interface IApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

/**
 * Paginated API response interface
 */
export interface IPaginatedResponse<T> extends IApiResponse<T> {
  pagination?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

/**
 * Error response interface
 */
export interface IErrorResponse {
  success: false;
  message: string;
  error: string;
  statusCode: number;
}
