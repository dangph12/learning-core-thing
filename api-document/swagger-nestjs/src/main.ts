import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { apiReference } from '@scalar/nestjs-api-reference';
import { AppModule } from './app.module';
import { buildOpenApiDocument } from './swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const document = buildOpenApiDocument(app);

  app.use(
    '/reference',
    apiReference({
      content: document,
    }),
  );

  const port = 3000;
  await app.listen(port);
  console.log(`API running at: http://localhost:${port}`);
  console.log(`Scalar UI at:   http://localhost:${port}/reference`);
}

bootstrap();
