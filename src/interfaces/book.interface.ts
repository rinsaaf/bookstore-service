/**
 * Book entity interface
 */
export interface IBook {
  id: string;
  title: string;
  author: string;
  year: number;
  genre?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Create Book DTO
 */
export interface ICreateBookDTO {
  title: string;
  author: string;
  year: number;
  genre?: string;
}

/**
 * Update Book DTO (all fields optional for partial updates)
 */
export interface IUpdateBookDTO {
  title?: string;
  author?: string;
  year?: number;
  genre?: string;
}

/**
 * Book query parameters for filtering and pagination
 */
export interface IBookQuery {
  page?: number;
  limit?: number;
  search?: string;
  genre?: string;
}
