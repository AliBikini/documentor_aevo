import { UserRole } from "./enums";

export class UserCredentials
{
    email: string = "";
    password: string = "";
}

export class User
{
    id : string = "0";
    nameFirst: string = "";
    nameLast: string = "";
    role?: UserRole | undefined = undefined;

    credentials?: UserCredentials = undefined;
    token?: string = undefined;

    constructor(id: string, nameFirst: string, nameLast: string, role: UserRole, token?: string, credentials?: UserCredentials)
    {
        this.id = id;
        this.nameFirst = nameFirst;
        this.nameLast = nameLast;
        this.role = role;
        this.credentials = credentials;
        this.token = token;
    }
}

export type DtoUserRegister = 
{
    email: string;
    password: string;
    nameFirst: string;
    nameLast: string;
    role: UserRole;
}

export type DtoUserLogin = 
{
    email: string;
    password: string;
}

export type DtoUserCredentials = 
{
    email: string;
    password: string;
}

export type DtoUserUpdate = 
{
    email: string;
    roleUpdated: UserRole;
    nameFirstUpdated: string;
    nameLastUpdated: string;
}

export type DtoUserDelete = 
{
    emailUserToDelete: string;
}