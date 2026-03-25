import { IsString, IsInt, IsOptional, Length, Min, Max } from 'class-validator';

/**
 * DTO for creating a new book
 */
export class CreateBookDto {
  @IsString()
  @Length(1, 255, { message: 'Title must be between 1 and 255 characters' })
  title!: string;

  @IsString()
  @Length(1, 255, { message: 'Author must be between 1 and 255 characters' })
  author!: string;

  @IsInt()
  @Min(1000, { message: 'Year must be at least 1000' })
  @Max(new Date().getFullYear() + 1, { message: `Year cannot exceed ${new Date().getFullYear() + 1}` })
  year!: number;

  @IsOptional()
  @IsString()
  @Length(0, 100, { message: 'Genre must not exceed 100 characters' })
  genre?: string;
}
