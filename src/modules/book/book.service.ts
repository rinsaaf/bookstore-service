import { Book } from '@prisma/client';
import { BookRepository } from './book.repository';
import { CreateBookDto, UpdateBookDto, BookQueryDto } from './dto';

/**
 * Service for Book business logic
 * Handles all business operations for books
 */
export class BookService {
  private repository: BookRepository;

  constructor() {
    this.repository = new BookRepository();
  }

  /**
   * Get all books with pagination and filtering
   */
  async getAllBooks(query: BookQueryDto): Promise<{
    books: Book[];
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
  }> {
    const { page = 1, limit = 10 } = query;

    const { books, total } = await this.repository.findAll(query);

    return {
      books,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Get a single book by ID
   */
  async getBookById(id: string): Promise<Book> {
    const book = await this.repository.findById(id);

    if (!book) {
      const error: any = new Error(`Book not found with ID: ${id}`);
      error.status = 404;
      throw error;
    }

    return book;
  }

  /**
   * Create a new book
   */
  async createBook(dto: CreateBookDto): Promise<Book> {
    try {
      return await this.repository.create(dto);
    } catch (error) {
      const err: any = new Error('Failed to create book');
      err.status = 400;
      err.originalError = error;
      throw err;
    }
  }

  /**
   * Update a book by ID
   */
  async updateBook(id: string, dto: UpdateBookDto): Promise<Book> {
    // Check if book exists
    const exists = await this.repository.exists(id);
    if (!exists) {
      const error: any = new Error(`Book not found with ID: ${id}`);
      error.status = 404;
      throw error;
    }

    try {
      return await this.repository.update(id, dto);
    } catch (error) {
      const err: any = new Error('Failed to update book');
      err.status = 400;
      err.originalError = error;
      throw err;
    }
  }

  /**
   * Delete a book by ID
   */
  async deleteBook(id: string): Promise<{ id: string }> {
    // Check if book exists
    const exists = await this.repository.exists(id);
    if (!exists) {
      const error: any = new Error(`Book not found with ID: ${id}`);
      error.status = 404;
      throw error;
    }

    try {
      await this.repository.delete(id);
      return { id };
    } catch (error) {
      const err: any = new Error('Failed to delete book');
      err.status = 400;
      err.originalError = error;
      throw err;
    }
  }
}
