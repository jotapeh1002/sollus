import { timestamp } from 'drizzle-orm/pg-core';
import { uuid, pgTable, text } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
    id: uuid('id').defaultRandom().primaryKey(),
    name: text('name').notNull(),
    email: text('email').notNull().unique(),
    cpf: text('cpf').notNull().unique(),
    phone: text('phone').notNull().unique(),
    dateOfBirth: text('date_of_birth').notNull(),
    pass: text('pass').notNull(),
    lastLoginIp: text('last_login_ip').notNull(),
    lastLoginAt: timestamp('last_login_at', { withTimezone: true, mode: 'date', }).defaultNow().notNull(),
    createdAt: timestamp('created_at', { withTimezone: true, mode: 'date', }).defaultNow().notNull(),
    UpdatedAt: timestamp('updated_at', { withTimezone: true, mode: 'date', }),
    deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'date', }),
});

export type UsersType = typeof users.$inferSelect;
export type NewUsersType = typeof users.$inferInsert;
