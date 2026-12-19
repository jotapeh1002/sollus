import { UsersType } from "../../infra/db/schemas";
import bcrypt from 'bcrypt'
import { Exception } from "../../errors/exception";

let model = 'user_model'

export class Users {
    constructor(private readonly users: UsersType) { }

    async Create(props: Omit<UsersType, 'createdAt' | 'updatedAt' | 'deletedAt' | 'lastLoginAt' | 'lastLoginIp' | 'id'>) {
        try {
            props.pass = await bcrypt.hash(props.pass, 10)
        } catch (error: unknown) {
            Exception.INTERNAL_SERVER(model, 'Error to create hash')
        }
        return new Users({ ...this.users, ...props, createdAt: new Date() })
    }

    async verifyPass(plainPass: string, hashPass: string) {
        try {
            await bcrypt.compare(plainPass, hashPass)
        } catch (error: unknown) {
            Exception.INTERNAL_SERVER(model, 'Error to compare hash')
        }
    }

    props() {
        return { ...this.users }
    }
}