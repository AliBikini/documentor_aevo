import {
  IRepositoryUser,
  TUserLogin,
  TUserRegister,
  TUserUpdate,
  User,
} from "../../../../documentor-core/documentor-core";
import { ApiHttpService } from "./api.http.service";

export class RepositoryUserApi implements IRepositoryUser {
  private httpService: ApiHttpService;
  private token: string | null;
  private endPointUser: string;
  private endPointAuth: string;

  constructor(endPoint: string, token: string | null) {
    this.httpService = new ApiHttpService(endPoint);
    this.token = token;
    console.log(endPoint);
    this.endPointUser = "user/";
    this.endPointAuth = "auth/";
  }

  get(id: string): Promise<User> {
    throw new Error("Method not implemented.");
  }

  async getByToken(token: string): Promise<User> {
    return await this.httpService.get(this.endPointUser + "userByToken", token);
  }

  getAll(): Promise<User[]> {
    throw new Error("Method not implemented.");
  }
  register(userRegister: TUserRegister): Promise<boolean> {
    throw new Error("Method not implemented.");
  }
  async login(userLogin: TUserLogin): Promise<string | undefined> {
    return await this.httpService.post(
      this.endPointAuth + "login",
      this.token,
      userLogin
    );
  }
  update(userUpdate: TUserUpdate): Promise<User | undefined> {
    throw new Error("Method not implemented.");
  }
  delete(id: string): Promise<boolean> {
    throw new Error("Method not implemented.");
  }

  public getToken(): string | null {
    return this.token;
  }
}
