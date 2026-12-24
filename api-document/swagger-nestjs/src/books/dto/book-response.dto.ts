import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

export const BookGenreSchema = z.enum([
  'software',
  'architecture',
  'database',
  'product',
]);

export const BookSchema = z.object({
  id: z.number().int().describe('ID sách').meta({ example: 1 }),
  title: z
    .string()
    .min(2)
    .describe('Tên sách')
    .meta({ example: 'Designing Data-Intensive Applications' }),
  author: z
    .string()
    .min(2)
    .describe('Tên tác giả')
    .meta({ example: 'Martin Kleppmann' }),
  genre: BookGenreSchema.describe('Thể loại sách'),
  publishedYear: z
    .number()
    .int()
    .min(1950)
    .max(2100)
    .describe('Năm xuất bản')
    .meta({ example: 2017 }),
  summary: z
    .string()
    .optional()
    .describe('Mô tả ngắn về nội dung sách')
    .meta({
      example: 'Tổng hợp các nguyên lý cốt lõi của hệ thống phân tán và dữ liệu lớn.',
    }),
});

export type BookGenre = z.infer<typeof BookGenreSchema>;
export class BookResponseDto extends createZodDto(BookSchema) {}
