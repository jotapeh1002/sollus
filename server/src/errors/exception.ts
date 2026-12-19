import { HttpException, Logger } from '@nestjs/common';

export class Exception {

    static internal_error = new HttpException({
        statusCode: 500,
        code: 'INTERNAL_SEVER_ERROR',
        message: 'Houve um erro inesperado, caso o mesmo venha a se reepetir contate o suporte.'
    }, 500);

    static NOT_FOUNDER(message?: string): never {
        throw new HttpException({
            statusCode: 404,
            code: 'NOT_FOUNDER',
            message,
        }, 400);
    }

    static INTERNAL_SERVER(operation: string, error: unknown, attrs?: Record<string, unknown>, message?: string): never {
        message = message ?? 'INTERNAL_SERVER_ERROR'
        Logger.error({ message, "operation": operation, "error": error, ...attrs })
        throw this.internal_error
    }

    static DATABASE_SERVER(operation: string, error: unknown, attrs?: Record<string, unknown>): never {
        this.INTERNAL_SERVER(operation, error, attrs, 'DATABASE_SERVER_ERROR')
    }

    static LOGCACHE(operation: string, error: unknown, key: string, attrs?: Record<string, unknown>) {
        const message = 'CACHE_SERVER_ERROR'
        return Logger.error({ message, "operation": operation, "error": error, "key": key, ...attrs })
    }
}