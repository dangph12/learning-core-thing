import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags
} from '@nestjs/swagger';
import { BooksService } from './books.service';
import { BookResponseDto } from './dto/book-response.dto';
import { CreateBookDto } from './dto/create-book.dto';
import { ListBooksQueryDto } from './dto/list-books-query.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@ApiTags('Books')
@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  @ApiOperation({
    summary: 'Lấy danh sách sách',
    description:
      'Hỗ trợ tìm kiếm theo từ khóa, lọc theo thể loại và phân trang.'
  })
  @ApiOkResponse({
    description: 'Danh sách sách phù hợp điều kiện',
    type: [BookResponseDto]
  })
  findAll(@Query() query: ListBooksQueryDto): BookResponseDto[] {
    return this.booksService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Xem chi tiết một cuốn sách' })
  @ApiParam({ name: 'id', description: 'ID sách', example: 1 })
  @ApiOkResponse({ description: 'Thông tin sách', type: BookResponseDto })
  @ApiNotFoundResponse({ description: 'Không tìm thấy sách với ID này' })
  findOne(@Param('id', ParseIntPipe) id: number): BookResponseDto {
    return this.booksService.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Tạo sách mới' })
  @ApiCreatedResponse({
    description: 'Tạo sách thành công',
    type: BookResponseDto
  })
  @ApiBadRequestResponse({ description: 'Dữ liệu đầu vào không hợp lệ' })
  create(@Body() dto: CreateBookDto): BookResponseDto {
    return this.booksService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Cập nhật thông tin sách' })
  @ApiParam({ name: 'id', description: 'ID sách cần sửa', example: 1 })
  @ApiOkResponse({
    description: 'Cập nhật thành công',
    type: BookResponseDto
  })
  @ApiBadRequestResponse({ description: 'Dữ liệu đầu vào không hợp lệ' })
  @ApiNotFoundResponse({ description: 'Không tìm thấy sách với ID này' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBookDto
  ): BookResponseDto {
    return this.booksService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({
    summary: 'Xóa sách'
  })
  @ApiParam({ name: 'id', description: 'ID sách cần xóa', example: 1 })
  @ApiNoContentResponse({ description: 'Xóa thành công' })
  @ApiNotFoundResponse({ description: 'Không tìm thấy sách với ID này' })
  remove(@Param('id', ParseIntPipe) id: number): void {
    this.booksService.remove(id);
  }
}
