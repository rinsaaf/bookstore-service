import { PrismaClient, Book } from '@prisma/client';
import { CreateBookDto, UpdateBookDto, BookQueryDto } from './dto';

/**
 * Repository for Book entity
 * Handles all database operations for books
 */
export class BookRepository {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  /**
   * Find all books with pagination and filtering
   */
  async findAll(query: BookQueryDto): Promise<{ books: Book[]; total: number }> {
    const { page = 1, limit = 10, search, genre } = query;

    // Build where clause
    const where: any = {};

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { author: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (genre) {
      where.genre = { contains: genre, mode: 'insensitive' };
    }

    // Get total count
    const total = await this.prisma.book.count({ where });

    // Calculate pagination
    const skip = (page - 1) * limit;

    // Fetch books
    const books = await this.prisma.book.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
    });

    return { books, total };
  }

  /**
   * Find a book by ID
   */
  async findById(id: string): Promise<Book | null> {
    return this.prisma.book.findUnique({
      where: { id },
    });
  }

  /**
   * Create a new book
   */
  async create(data: CreateBookDto): Promise<Book> {
    return this.prisma.book.create({
      data,
    });
  }

  /**
   * Update a book by ID
   */
  async update(id: string, data: UpdateBookDto): Promise<Book> {
    return this.prisma.book.update({
      where: { id },
      data,
    });
  }

  /**
   * Delete a book by ID
   */
  async delete(id: string): Promise<Book> {
    return this.prisma.book.delete({
      where: { id },
    });
  }

  /**
   * Check if a book exists by ID
   */
  async exists(id: string): Promise<boolean> {
    const count = await this.prisma.book.count({
      where: { id },
    });
    return count > 0;
  }

  /**
   * Disconnect Prisma client
   */
  async disconnect(): Promise<void> {
    await this.prisma.$disconnect();
  }
}
