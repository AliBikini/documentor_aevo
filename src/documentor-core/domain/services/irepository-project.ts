import { DtoProjectCreate, DtoProjectUpdate, Project } from "../entities/project"

export interface IRepositoryProject
{
    get(id: string): Promise<Project | undefined>
    getAll(): Promise<Project[]>
    create(projectCreate: DtoProjectCreate): Promise<Project>
    update(projectUpdate: DtoProjectUpdate): Promise<Project | undefined>
    delete(id: string): Promise<boolean>
}