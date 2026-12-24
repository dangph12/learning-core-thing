import { Injectable, NotFoundException } from '@nestjs/common';
import { BookResponseDto } from './dto/book-response.dto';
import { CreateBookDto } from './dto/create-book.dto';
import { ListBooksQueryDto } from './dto/list-books-query.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  private nextId = 3;
  private books: BookResponseDto[] = [
    {
      id: 1,
      title: 'Clean Code',
      author: 'Robert C. Martin',
      genre: 'software',
      publishedYear: 2008,
      summary: 'Cẩm nang viết mã dễ đọc và dễ bảo trì.',
    },
    {
      id: 2,
      title: 'Designing Data-Intensive Applications',
      author: 'Martin Kleppmann',
      genre: 'architecture',
      publishedYear: 2017,
      summary: 'Tổng hợp các nguyên lý cốt lõi của hệ thống phân tán và dữ liệu lớn.',
    },
  ];

  findAll(query: ListBooksQueryDto): BookResponseDto[] {
    const { search, genre, page = 1, limit = 10 } = query;

    const filtered = this.books.filter((book) => {
      const matchGenre = !genre || book.genre === genre;
      const keyword = search?.trim().toLowerCase();
      const matchSearch =
        !keyword ||
        book.title.toLowerCase().includes(keyword) ||
        book.author.toLowerCase().includes(keyword);

      return matchGenre && matchSearch;
    });

    const start = (page - 1) * limit;
    return filtered.slice(start, start + limit);
  }

  findOne(id: number): BookResponseDto {
    const book = this.books.find((item) => item.id === id);
    if (!book) {
      throw new NotFoundException(`Book with id ${id} not found`);
    }
    return book;
  }

  create(dto: CreateBookDto): BookResponseDto {
    const newBook: BookResponseDto = {
      id: this.nextId++,
      ...dto,
    };
    this.books.push(newBook);
    return newBook;
  }

  update(id: number, dto: UpdateBookDto): BookResponseDto {
    const book = this.findOne(id);
    Object.assign(book, dto);
    return book;
  }

  remove(id: number): void {
    const index = this.books.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Book with id ${id} not found`);
    }
    this.books.splice(index, 1);
  }
}
