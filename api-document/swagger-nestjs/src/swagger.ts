import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { cleanupOpenApiDoc } from 'nestjs-zod';

export function buildOpenApiDocument(app: INestApplication) {
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Books API')
    .setDescription(
      'Ví dụ thực hành OpenAPI (Swagger) với NestJS + Zod + CLI export.',
    )
    .setVersion('1.0.1')
    .build();

  const rawDocument = SwaggerModule.createDocument(app, swaggerConfig);
  return cleanupOpenApiDoc(rawDocument);
}
