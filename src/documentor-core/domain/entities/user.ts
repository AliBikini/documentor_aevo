import { UserRole } from "./enums";

export class UserCredentials implements TUserCredentials
{
    email: string = "";
    password: string = "";
}

export type TUserCredentials = 
{
    email: string;
    password: string;
}

export class User implements TUser
{
    private _id : string = "0";
    private _nameFirst: string = "";
    private _nameLast: string = "";
    private _role: UserRole;

    private _credentials?: UserCredentials = undefined;
    private _token?: string = undefined;

    constructor(id: string, nameFirst: string, nameLast: string, role: UserRole, token?: string, credentials?: UserCredentials)
    {
        this._id = id;
        this._nameFirst = nameFirst;
        this._nameLast = nameLast;
        this._role = role;
        this._credentials = credentials;
        this._token = token;
    }
    
    public get id() : string {
        return this._id;
    }
    
    public get nameFirst() : string {
        return this._nameFirst;
    }
    public set nameFirst(v : string) {
        this._nameFirst = v;
    }
    
    public get nameLast() : string {
        return this._nameLast;
    }
    public set nameLast(v : string) {
        this._nameLast = v;
    }

    public get role() : UserRole {
        return this._role;
    }
    public set role(v : UserRole) {
        this._role = v;
    }

    public get credentials() : UserCredentials | undefined {
        return this._credentials;
    }
    public set credentials(v : UserCredentials | undefined) {
        this._credentials = v;
    }

    public get token() : string | undefined {
        return this._token;
    }
    public set token(v : string | undefined) {
        this._token = v;
    }
}

export type TUser = 
{
    id: string;
    nameFirst: string;
    nameLast: string;
    role: UserRole;
    credentials: TUserCredentials | undefined;
    token: string | undefined;
}

export type TUserRegister = 
{
    credentials: TUserCredentials;
    nameFirst: string;
    nameLast: string;
    role: UserRole;
}

export type TUserLogin = 
{
    email: string;
    password: string;
}

export type TUserUpdate = 
{
    email: string;
    roleUpdated: UserRole;
    nameFirstUpdated: string;
    nameLastUpdated: string;
}

export type TUserDelete = 
{
    emailUserToDelete: string;
}