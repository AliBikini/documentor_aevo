import { IRepositoryUser, TUserLogin, TUserRegister, TUserUpdate, User } from "../../../../documentor-core/documentor-core";
import { ApiHttpService } from "./api.http.service";

export class RepositoryUserApi implements IRepositoryUser
{
    private httpService: ApiHttpService;
    private token: string | null;
    private endPointAuth: string;

    constructor(endPoint: string, token: string | null)
    {
        this.httpService = new ApiHttpService(endPoint);
        this.token = token;
        console.log(endPoint);
        this.endPointAuth = "auth/"
    }

    get(id: string): Promise<User> {
        throw new Error("Method not implemented.");
    }
    getAll(): Promise<User[]> {
        throw new Error("Method not implemented.");
    }
    register(userRegister: TUserRegister): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
    async login(userLogin: TUserLogin): Promise<string | undefined> {
        return await this.httpService.post(this.endPointAuth + "login", this.token, userLogin)
    }
    update(userUpdate: TUserUpdate): Promise<User | undefined> {
        throw new Error("Method not implemented.");
    }
    delete(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

}