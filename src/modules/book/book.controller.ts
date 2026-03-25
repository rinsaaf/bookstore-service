import { Request, Response } from 'express';
import { BookService } from './book.service';
import { CreateBookDto, UpdateBookDto, BookQueryDto } from './dto';
import { validate } from 'class-validator';
import { plainToClass } from 'class-transformer';

/**
 * Book Controller
 * Handles HTTP requests for book operations
 */
export class BookController {
  private service: BookService;

  constructor() {
    this.service = new BookService();
  }

  /**
   * @swagger
   * @ApiOperation - Get all books
   * @ApiDescription - Retrieve a paginated list of all books with optional filtering
   * @ApiBearerAuth
   * @ApiTags - Books
   * @ApiQuery - page, limit, search, genre
   * @ApiResponse - 200: Books retrieved successfully
   * @ApiResponse - 401: Unauthorized - Invalid or missing authentication token
   * @ApiResponse - 500: Internal Server Error
   */
  async getAllBooks(req: Request, res: Response): Promise<void> {
    try {
      // Transform and validate query parameters
      const queryDto = plainToClass(BookQueryDto, req.query);
      const errors = await validate(queryDto);

      if (errors.length > 0) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.map((err) => ({
            property: err.property,
            constraints: err.constraints,
          })),
        });
        return;
      }

      const result = await this.service.getAllBooks(queryDto);

      res.status(200).json({
        success: true,
        message: 'Books retrieved successfully',
        data: result.books,
        pagination: result.pagination,
      });
    } catch (error: any) {
      console.error('Error in getAllBooks:', error);
      res.status(error.status || 500).json({
        success: false,
        message: error.message || 'Failed to retrieve books',
        error: error.message,
      });
    }
  }

  /**
   * @swagger
   * @ApiOperation - Get a book by ID
   * @ApiDescription - Retrieve a single book by its unique identifier
   * @ApiBearerAuth
   * @ApiTags - Books
   * @ApiParam - id (path parameter)
   * @ApiResponse - 200: Book retrieved successfully
   * @ApiResponse - 404: Book not found
   * @ApiResponse - 401: Unauthorized
   * @ApiResponse - 500: Internal Server Error
   */
  async getBookById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      if (!id) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          error: 'Book ID is required',
        });
        return;
      }

      const book = await this.service.getBookById(id);

      res.status(200).json({
        success: true,
        message: 'Book retrieved successfully',
        data: book,
      });
    } catch (error: any) {
      console.error('Error in getBookById:', error);
      const statusCode = error.status || 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || 'Failed to retrieve book',
        error: error.message,
      });
    }
  }

  /**
   * @swagger
   * @ApiOperation - Create a new book
   * @ApiDescription - Add a new book to the bookstore database
   * @ApiBearerAuth
   * @ApiTags - Books
   * @ApiBody - CreateBookDto
   * @ApiResponse - 201: Book created successfully
   * @ApiResponse - 400: Bad Request - Invalid input data
   * @ApiResponse - 401: Unauthorized - Invalid or missing authentication token
   * @ApiResponse - 500: Internal Server Error
   */
  async createBook(req: Request, res: Response): Promise<void> {
    try {
      // Transform and validate DTO
      const createDto = plainToClass(CreateBookDto, req.body);
      const errors = await validate(createDto);

      if (errors.length > 0) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.map((err) => ({
            property: err.property,
            constraints: err.constraints,
          })),
        });
        return;
      }

      const book = await this.service.createBook(createDto);

      res.status(201).json({
        success: true,
        message: 'Book created successfully',
        data: book,
      });
    } catch (error: any) {
      console.error('Error in createBook:', error);
      const statusCode = error.status || 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || 'Failed to create book',
        error: error.message,
      });
    }
  }

  /**
   * @swagger
   * @ApiOperation - Update a book
   * @ApiDescription - Update an existing book by ID. Supports partial updates.
   * @ApiBearerAuth
   * @ApiTags - Books
   * @ApiParam - id (path parameter)
   * @ApiBody - UpdateBookDto
   * @ApiResponse - 200: Book updated successfully
   * @ApiResponse - 400: Bad Request - Invalid input data
   * @ApiResponse - 404: Book not found
   * @ApiResponse - 401: Unauthorized - Invalid or missing authentication token
   * @ApiResponse - 500: Internal Server Error
   */
  async updateBook(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      if (!id) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          error: 'Book ID is required',
        });
        return;
      }

      // Transform and validate DTO
      const updateDto = plainToClass(UpdateBookDto, req.body);
      const errors = await validate(updateDto);

      if (errors.length > 0) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.map((err) => ({
            property: err.property,
            constraints: err.constraints,
          })),
        });
        return;
      }

      const book = await this.service.updateBook(id, updateDto);

      res.status(200).json({
        success: true,
        message: 'Book updated successfully',
        data: book,
      });
    } catch (error: any) {
      console.error('Error in updateBook:', error);
      const statusCode = error.status || 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || 'Failed to update book',
        error: error.message,
      });
    }
  }

  /**
   * @swagger
   * @ApiOperation - Delete a book
   * @ApiDescription - Remove a book from the bookstore database by ID
   * @ApiBearerAuth
   * @ApiTags - Books
   * @ApiParam - id (path parameter)
   * @ApiResponse - 200: Book deleted successfully
   * @ApiResponse - 404: Book not found
   * @ApiResponse - 401: Unauthorized - Invalid or missing authentication token
   * @ApiResponse - 500: Internal Server Error
   */
  async deleteBook(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      if (!id) {
        res.status(400).json({
          success: false,
          message: 'Validation failed',
          error: 'Book ID is required',
        });
        return;
      }

      const result = await this.service.deleteBook(id);

      res.status(200).json({
        success: true,
        message: 'Book deleted successfully',
        data: result,
      });
    } catch (error: any) {
      console.error('Error in deleteBook:', error);
      const statusCode = error.status || 500;
      res.status(statusCode).json({
        success: false,
        message: error.message || 'Failed to delete book',
        error: error.message,
      });
    }
  }
}
