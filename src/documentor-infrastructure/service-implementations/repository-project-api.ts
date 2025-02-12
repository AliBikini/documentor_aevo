import { Project, DtoProjectCreate, DtoProjectUpdate } from "../../documentor-core/domain/entities/project";
import { IRepositoryProject } from "../../documentor-core/domain/services/irepository-project";

export class RepositoryProjectApi implements IRepositoryProject
{
    async get(id: string): Promise<Project> {
        return new Project("test", "test", "test", []);
    }
    getAll(): Promise<Project[]> {
        throw new Error("Method not implemented.");
    }
    create(projectCreate: DtoProjectCreate): Promise<Project> {
        throw new Error("Method not implemented.");
    }
    update(projectUpdate: DtoProjectUpdate): Promise<Project | undefined> {
        throw new Error("Method not implemented.");
    }
    delete(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

}