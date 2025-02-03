import { Injectable } from '@nestjs/common';
import { User, UserRole } from '../../../../documentor-core/documentor-core';
import { DtoUserRegister, DtoUserUpdate, DtoUserDelete, DtoUserCredentials } from '../../../../documentor-core/documentor-core';
import { IUserService } from './iuser.service';

@Injectable()
export class UserServiceMemory implements IUserService
{
    users: User[] = [];

    constructor()
    {
        this.users = 
        [
            new User("0", "Ali", "Biyikli", UserRole.leader, undefined, { email: 'ali@mail.com', password: 'aliPassword' }),
            new User("1", "Pietje", "Peter", UserRole.member, undefined, { email: 'pietje@mail.com', password: 'pietjePassword' }),
            new User("2", "Admin", "Istrator", UserRole.admin, undefined, { email: 'admin@mail.com', password: 'adminPassword' }),
        ];
    }

    async getAll(): Promise<User[]> {
        return this.users;
    }
    
    async get(id: string): Promise<User | undefined> {
        let userFound: User | undefined = undefined;

        this.users.forEach(element => {
            if (element.id == id)
            {
                userFound = element;
                return;
            }
        });

        return userFound;
    }

    async getByEmail(email: string): Promise<User | undefined> {
        let userFound: User | undefined = undefined;

        this.users.forEach(element => {
            if (element.credentials?.email == email)
            {
                userFound = element;
                return;
            }
        });

        return userFound;
    }

    async create(user: DtoUserRegister): Promise<User  | undefined> {
        let userNew : User = new User(this.getRandomId(), user.nameFirst, user.nameLast, user.role, undefined, { email: user.email, password: user.password });
        this.users.push(userNew);
        return userNew;
    }

    getRandomId() : string 
    {
        let rnd: number = Math.random();
        return rnd.toString();
    }

    async update(user: DtoUserUpdate): Promise<User | undefined> {
        let userToUpdate: User | undefined = await this.get(user.email);

        if (userToUpdate == undefined)
        {
            return undefined;
        }

        userToUpdate.nameFirst = user.nameFirstUpdated;
        userToUpdate.nameLast = user.nameLastUpdated;

        return userToUpdate;
    }

    async delete(user: DtoUserDelete): Promise<boolean> {
        let userToDelete: User | undefined = undefined;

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

        let userListNew: User[] = [];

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