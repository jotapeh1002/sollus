import { Injectable } from '@nestjs/common';
import { InjectDrizzle } from '@nestjs/drizzle';
import { eq } from 'drizzle-orm';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { UsersType, users } from '../schemas';
import { Users } from '../../../app/models/user';
import { UserRepositoryInterface } from '../../../app/interfaces/user.repository.interface';
import { Exception } from '../../../errors/exception';

@Injectable()
export class UsersRepository implements UserRepositoryInterface {
    constructor(
        @InjectDrizzle() private readonly db: NodePgDatabase,
    ) { }

    async insert(user: UsersType): Promise<Users> {
        const [created] = await this.db.insert(users).values(user).returning()
            .catch((error) => Exception.DATABASE_SERVER('USER_INSERT', error))
        return new Users(created);
    }

    async findById(id: string): Promise<Users | null> {
        const [found] = await this.db.select().from(users).where(eq(users.id, id)).limit(1)
            .catch((error) => Exception.DATABASE_SERVER('USER_FIND_BY_ID', error))
        return found ? new Users(found) : null
    }

    async findByEmail(email: string): Promise<Users | null> {
        const [found] = await this.db.select().from(users).where(eq(users.email, email)).limit(1)
            .catch((error) => Exception.DATABASE_SERVER('USER_FIND_BY_EMAIL', error))
        return found ? new Users(found) : null
    }

    async findByCpf(cpf: string): Promise<Users | null> {
        const [found] = await this.db.select().from(users).where(eq(users.cpf, cpf)).limit(1)
            .catch((error) => Exception.DATABASE_SERVER('USER_FIND_BY_CPF', error))
        return found ? new Users(found) : null
    }

    async findByPhone(phone: string): Promise<Users | null> {
        const [found] = await this.db.select().from(users).where(eq(users.phone, phone)).limit(1)
            .catch((error) => Exception.DATABASE_SERVER('USER_FIND_BY_PHONE', error))
        return found ? new Users(found) : null
    }

    async findAll(): Promise<Users[]> {
        return (await this.db.select().from(users)
            .catch((error) => Exception.DATABASE_SERVER('USER_FIND_ALL', error)))
            .map((v) => new Users(v))
    }

    async update(user: UsersType): Promise<Users | null> {
        const [updated] = await this.db.update(users).set({ ...user, UpdatedAt: new Date() })
            .where(eq(users.id, user.id)).returning()
            .catch((error) => Exception.DATABASE_SERVER('USER_UPDATE', error))
        return updated ? new Users(updated) : null
    }

    async delete(id: string): Promise<Users | null> {
        const [deleted] = await this.db.delete(users).where(eq(users.id, id))
            .returning().catch((error) => Exception.DATABASE_SERVER('USER_DELETE', error))
        return deleted ? new Users(deleted) : null;
    }
}
