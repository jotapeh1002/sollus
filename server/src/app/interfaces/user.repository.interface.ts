import { UsersType } from '../../infra/db/schemas';
import { Users } from '../models/user';

export interface UserRepositoryInterface {
    insert(user: UsersType): Promise<Users>;
    findById(id: string): Promise<Users | null>;
    findByEmail(email: string): Promise<Users | null>;
    findByPhone(phone: string): Promise<Users | null>;
    findAll(): Promise<Users[]>;
    update(user: UsersType): Promise<Users | null>;
    delete(id: string): Promise<Users | null>;
}
