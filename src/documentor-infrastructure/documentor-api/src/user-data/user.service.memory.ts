import { Injectable } from '@nestjs/common';
import { TUser, TUserDelete, TUserRegister, TUserUpdate, UserRole } from '../../../../documentor-core/documentor-core';
import { IUserService } from './iuser.service';

@Injectable()
export class UserServiceMemory implements IUserService
{
    users: TUser[] = [];

    constructor()
    {
        this.users = 
        [
            {
                id: '0',
                nameFirst: 'Ali',
                nameLast: 'Biyikli',
                role: UserRole.leader,
                token: undefined,
                credentials: 
                {
                    email: 'ali@mail.com',
                    password: 'aliPassword'
                }
            },
            {
                id: '1',
                nameFirst: 'Pietje',
                nameLast: 'Peter',
                role: UserRole.member,
                token: undefined,
                credentials: 
                {
                    email: 'pietje@mail.com',
                    password: 'pietjePassword'
                }
            },
            {
                id: '2',
                nameFirst: 'Admin',
                nameLast: 'Istrator',
                role: UserRole.admin,
                token: undefined,
                credentials: 
                {
                    email: 'admin@mail.com',
                    password: 'adminPassword'
                }
            },
        ];
    }

    async getAll(): Promise<TUser[]> {
        return this.users;
    }
    
    async get(id: string): Promise<TUser | undefined> {
        let userFound: TUser | undefined = undefined;

        this.users.forEach(element => {
            if (element.id == id)
            {
                userFound = element;
                return;
            }
        });

        return userFound;
    }

    async getByEmail(email: string): Promise<TUser | undefined> {
        let userFound: TUser | undefined = undefined;

        this.users.forEach(element => {
            if (element.credentials?.email == email)
            {
                userFound = element;
                return;
            }
        });

        return userFound;
    }

    async create(user: TUserRegister): Promise<TUser  | undefined> {
        let userNew : TUser = { id: this.getRandomId(), ...user, token: undefined }
        this.users.push(userNew);
        return userNew;
    }

    getRandomId() : string 
    {
        let rnd: number = Math.random();
        return rnd.toString();
    }

    async update(user: TUserUpdate): Promise<TUser | undefined> {
        let userToUpdate: TUser | undefined = await this.get(user.email);

        if (userToUpdate == undefined)
        {
            return undefined;
        }

        userToUpdate.nameFirst = user.nameFirstUpdated;
        userToUpdate.nameLast = user.nameLastUpdated;

        return userToUpdate;
    }

    async delete(user: TUserDelete): Promise<boolean> {
        let userToDelete: TUser | undefined = undefined;

        this.users.forEach(element => {
            if (element.credentials?.email == user.emailUserToDelete)
            {
                userToDelete = element;
                return;
            }
        });

        if (userToDelete == undefined)
        {
            return false;
        }

        let userListNew: TUser[] = [];

        this.users.forEach(element => {
            if (element.credentials?.email != user.emailUserToDelete)
            {
                userListNew.push(element);
            }
        });

        this.users = userListNew;
        return true;
    }
}