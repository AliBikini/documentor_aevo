import { DtoUserLogin, DtoUserRegister, DtoUserUpdate, User } from "../entities/user"

export interface IRepositoryUser
{
    get(id: string): Promise<User>
    getAll(): Promise<User[]>
    register(userRegister: DtoUserRegister): Promise<boolean>
    login(userLogin: DtoUserLogin): Promise<string | undefined>
    update(userUpdate: DtoUserUpdate): Promise<User | undefined>
    delete(id: string): Promise<boolean>
}