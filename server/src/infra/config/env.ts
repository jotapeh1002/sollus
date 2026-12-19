import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppConfigService {
  constructor(private readonly config: ConfigService) {}

  get port(): number {
    return this.config.get<number>('PORT', 3000);
  }
  get databaseUrl(): string {
    return this.config.getOrThrow<string>('DATABASE_URL');
  }
  get redisHost(): string {
    return this.config.getOrThrow<string>('REDIS_HOST');
  }
  get redisPort(): number {
    return this.config.get<number>('REDIS_PORT', 6379);
  }
  get redisUsername(): string {
    return this.config.getOrThrow<string>('REDIS_USERNAME');
  }
  get redisPassword(): string {
    return this.config.getOrThrow<string>('REDIS_PASSWORD');
  }
  get jwtSecret(): string {
    return this.config.getOrThrow<string>('JWT_SECRET');
  }
}