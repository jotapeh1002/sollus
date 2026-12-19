
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './modules/app.module';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  const server = app.getHttpServer();

  server.maxHeadersCount = 100;
  server.headersTimeout = 15_000;
  server.requestTimeout = 30_000;
  server.keepAliveTimeout = 5_000;
  server.maxRequestsPerSocket = 1_000;

  app.useBodyParser('json', { limit: '1mb' });

  await app.listen(process.env.PORT ?? 300);
}

bootstrap()
