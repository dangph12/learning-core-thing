import { createZodDto } from 'nestjs-zod';
import { BookSchema } from './book-response.dto';

export const CreateBookSchema = BookSchema.omit({ id: true });

export class CreateBookDto extends createZodDto(CreateBookSchema) {}
