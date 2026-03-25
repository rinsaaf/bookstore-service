import { Router } from 'express';
import { BookController } from './book.controller';
import { authMiddleware } from '../../middlewares/auth.middleware';

/**
 * Book Module
 * Configures and exports book routes with authentication
 */
export class BookModule {
  public router: Router;
  private controller: BookController;

  constructor() {
    this.router = Router();
    this.controller = new BookController();
    this.initializeRoutes();
  }

  /**
   * Initialize all book routes
   */
  private initializeRoutes(): void {
    // Apply authentication middleware to all routes
    this.router.use(authMiddleware);

    /**
     * @openapi
     * /api/books:
     *   get:
     *     tags:
     *       - Books
     *     summary: Get all books
     *     description: Retrieve a list of all books with optional filtering and pagination
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: query
     *         name: page
     *         schema:
     *           type: integer
     *           minimum: 1
     *           default: 1
     *         description: Page number for pagination
     *       - in: query
     *         name: limit
     *         schema:
     *           type: integer
     *           minimum: 1
     *           maximum: 100
     *           default: 10
     *         description: Number of items per page
     *       - in: query
     *         name: search
     *         schema:
     *           type: string
     *         description: Search by title or author
     *       - in: query
     *         name: genre
     *         schema:
     *           type: string
     *         description: Filter by genre
     *     responses:
     *       200:
     *         description: Books retrieved successfully
     *       401:
     *         description: Unauthorized - Invalid or missing token
     *       500:
     *         description: Internal Server Error
     */
    this.router.get('/', this.controller.getAllBooks.bind(this.controller));

    /**
     * @openapi
     * /api/books/{id}:
     *   get:
     *     tags:
     *       - Books
     *     summary: Get a book by ID
     *     description: Retrieve a single book by its unique identifier
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *         description: Book ID
     *     responses:
     *       200:
     *         description: Book retrieved successfully
     *       404:
     *         description: Book not found
     *       401:
     *         description: Unauthorized
     */
    this.router.get('/:id', this.controller.getBookById.bind(this.controller));

    /**
     * @openapi
     * /api/books:
     *   post:
     *     tags:
     *       - Books
     *     summary: Create a new book
     *     description: Add a new book to the bookstore
     *     security:
     *       - bearerAuth: []
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/CreateBookDTO'
     *     responses:
     *       201:
     *         description: Book created successfully
     *       400:
     *         description: Validation error
     *       401:
     *         description: Unauthorized
     */
    this.router.post('/', this.controller.createBook.bind(this.controller));

    /**
     * @openapi
     * /api/books/{id}:
     *   put:
     *     tags:
     *       - Books
     *     summary: Update a book
     *     description: Update an existing book by ID. Supports partial updates.
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *         description: Book ID
     *     requestBody:
     *       required: true
     *       content:
     *         application/json:
     *           schema:
     *             $ref: '#/components/schemas/UpdateBookDTO'
     *     responses:
     *       200:
     *         description: Book updated successfully
     *       400:
     *         description: Validation error
     *       404:
     *         description: Book not found
     *       401:
     *         description: Unauthorized
     */
    this.router.put('/:id', this.controller.updateBook.bind(this.controller));

    /**
     * @openapi
     * /api/books/{id}:
     *   delete:
     *     tags:
     *       - Books
     *     summary: Delete a book
     *     description: Delete a book from the bookstore by ID
     *     security:
     *       - bearerAuth: []
     *     parameters:
     *       - in: path
     *         name: id
     *         required: true
     *         schema:
     *           type: string
     *         description: Book ID
     *     responses:
     *       200:
     *         description: Book deleted successfully
     *       404:
     *         description: Book not found
     *       401:
     *         description: Unauthorized
     */
    this.router.delete('/:id', this.controller.deleteBook.bind(this.controller));
  }

  /**
   * Get the configured router
   */
  public getRouter(): Router {
    return this.router;
  }
}
