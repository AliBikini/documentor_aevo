import { SqlConnection } from '../sqlConnection/sql.connection';
import {
  TUser,
  TUserRegister,
  TUserUpdate,
  TUserDelete,
  IRepositoryUser,
} from '../../../../documentor-core/documentor-core';
import { IUserService } from './iuser.service';
import { Inject, Logger } from '@nestjs/common';
import { Request } from 'tedious';
import {} from 'mssql';

export class UserServiceSQL implements IUserService {
  constructor(@Inject() private conn: SqlConnection) {}

  getAll(): Promise<TUser[]> {
    throw new Error('Method not implemented.');
  }

  async get(id: string): Promise<TUser | undefined> {
    return await this.conn
      .executeSql(`SELECT * FROM "user" WHERE id = '${id}'`)
      .then((result: any[]) => {
        if (result.length == 0) {
          return undefined;
        }

        const userResult: TUser = {
          id: result[0][0].value,
          credentials: {
            email: result[0][1].value,
            password: result[0][2].value,
          },
          role: result[0][3].value,
          nameFirst: result[0][4].value,
          nameLast: result[0][5].value,
          token: undefined,
        };

        // const userResult: TUser = {
        //   id: result[0][0].value,
        //   credentials: undefined,
        //   role: result[0][3].value,
        //   nameFirst: result[0][4].value,
        //   nameLast: result[0][5].value,
        //   token: undefined,
        // };

        return userResult;
      });
  }

  async getByEmail(email: string): Promise<TUser | undefined> {
    return await this.conn
      .executeSql(`SELECT * FROM "user" WHERE email = '${email}'`)
      .then((result: any[]) => {
        if (result.length == 0) {
          return undefined;
        }

        const userResult: TUser = {
          id: result[0][0].value,
          credentials: {
            email: result[0][1].value,
            password: result[0][2].value,
          },
          role: result[0][3].value,
          nameFirst: result[0][4].value,
          nameLast: result[0][5].value,
          token: undefined,
        };

        // const userResult: TUser = {
        //   id: result[0][0].value,
        //   credentials: undefined,
        //   role: result[0][3].value,
        //   nameFirst: result[0][4].value,
        //   nameLast: result[0][5].value,
        //   token: undefined,
        // };

        return userResult;
      });
  }

  create(user: TUserRegister): Promise<TUser | undefined> {
    throw new Error('Method not implemented.');
  }
  update(user: TUserUpdate): Promise<TUser | undefined> {
    throw new Error('Method not implemented.');
  }
  delete(user: TUserDelete): Promise<boolean> {
    throw new Error('Method not implemented.');
  }
}
