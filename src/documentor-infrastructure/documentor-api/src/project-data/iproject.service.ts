import { DtoProjectCreate, DtoProjectDelete, DtoProjectUpdate, Project } from "../../../../documentor-core/domain/entities/project";

export interface IProjectService
{
    create(project: DtoProjectCreate): Promise<Project | undefined>
    getAll(): Promise<Project[]>
    getAllFromProject(idProject: string): Promise<Project[]>
    get(id: string): Promise<Project | undefined>
    update(project: DtoProjectUpdate) : Promise<Project | undefined>
    delete(project: DtoProjectDelete) : Promise<boolean>
}