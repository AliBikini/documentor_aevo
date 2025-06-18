import { TUserLogin, TUserRegister, TUserUpdate, User } from "../entities/user";

export interface IRepositoryUser {
  get(id: string): Promise<User>;
  getByToken(token: string): Promise<User | undefined>;
  getAll(): Promise<User[]>;
  register(userRegister: TUserRegister): Promise<boolean>;
  login(userLogin: TUserLogin): Promise<string | undefined>;
  update(userUpdate: TUserUpdate): Promise<User | undefined>;
  delete(id: string): Promise<boolean>;
}
