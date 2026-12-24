import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';
import { BookGenreSchema } from './book-response.dto';

export const ListBooksQuerySchema = z.object({
  search: z
    .string()
    .optional()
    .describe('Từ khóa tìm theo tên sách hoặc tác giả')
    .meta({ example: 'Clean' }),
  genre: BookGenreSchema.optional().describe('Lọc theo thể loại sách'),
  page: z.coerce
    .number()
    .int()
    .min(1)
    .default(1)
    .describe('Số trang (bắt đầu từ 1)'),
  limit: z.coerce
    .number()
    .int()
    .min(1)
    .max(50)
    .default(10)
    .describe('Số lượng kết quả mỗi trang'),
});

export class ListBooksQueryDto extends createZodDto(ListBooksQuerySchema) {}
