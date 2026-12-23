import { Controller, Get, Param } from '@nestjs/common';

@Controller('users')
export class UserController {
  @Get(':id')
  // decorator pattern is used here to add metadata to the getUser method
  getUser(@Param('id') id: string): string {
    return `User with ID: ${id}`;
  }
}
