import { createZodDto } from 'nestjs-zod';
import { CreateBookSchema } from './create-book.dto';

export const UpdateBookSchema = CreateBookSchema.partial();

export class UpdateBookDto extends createZodDto(UpdateBookSchema) {}
