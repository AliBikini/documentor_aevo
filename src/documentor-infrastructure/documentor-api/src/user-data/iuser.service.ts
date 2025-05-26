import {
  TUser,
  TUserDelete,
  TUserRegister,
  TUserUpdate,
  User,
} from '../../../../documentor-core/documentor-core';

export interface IUserService {
  getAll(): Promise<TUser[]>;
  get(id: string): Promise<TUser | undefined>;
  getByEmail(email: string): Promise<TUser | undefined>;
  create(user: TUserRegister): Promise<TUser | undefined>;
  update(user: TUserUpdate): Promise<TUser | undefined>;
  delete(user: TUserDelete): Promise<boolean>;
}

export const IUserService = Symbol('IUserService');
