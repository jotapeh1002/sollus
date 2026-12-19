import { Global, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppConfigService } from '../infra/config/env';
import { DrizzleModule } from '@nestjs/drizzle';
import { drizzle } from 'drizzle-orm/node-postgres';
import { UsersRepository } from '../infra/db/repositories/users.repository';

@Global()
@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true, envFilePath: '.env' }),
        DrizzleModule.forRootAsync({
            inject: [AppConfigService],
            useFactory: (config: AppConfigService) => ({
                drizzle, connection: {
                    connectionString: config.databaseUrl,
                    max: 10,
                    min: 2,
                    idleTimeoutMillis: 30_000,
                    connectionTimeoutMillis: 5_000,
                    keepAlive: true,
                    keepAliveInitialDelayMillis: 10_000,
                }, autoCloseConnection: true,
            }),
        }),
    ],
    controllers: [],
    providers: [
        AppConfigService,
        { provide: 'USER_REPOSITORY', useClass: UsersRepository },
    ],
    exports: [AppConfigService, 'USER_REPOSITORY']
})
export class GlobalModule { }
