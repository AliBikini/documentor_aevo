import { TProjectCreate, TProjectUpdate, TProject } from "../entities/project"

export interface IRepositoryProject
{
    get(id: string): Promise<TProject | undefined>
    getAll(): Promise<TProject[]>
    create(projectCreate: TProjectCreate): Promise<TProject>
    update(projectUpdate: TProjectUpdate): Promise<TProject | undefined>
    delete(id: string): Promise<boolean>
}