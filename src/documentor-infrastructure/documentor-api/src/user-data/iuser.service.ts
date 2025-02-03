import { User } from "../../../../documentor-core/documentor-core";
import { DtoUserCredentials, DtoUserDelete, DtoUserRegister, DtoUserUpdate } from "../../../../documentor-core/documentor-core";

export interface IUserService
{
    getAll(): Promise<User[]>
    get(id: string): Promise<User | undefined>
    getByEmail(email: string): Promise<User | undefined>
    create(user: DtoUserRegister): Promise<User | undefined>
    update(user: DtoUserUpdate): Promise<User | undefined>
    delete(user: DtoUserDelete): Promise<boolean>;
}

export const IUserService = Symbol("IUserService");