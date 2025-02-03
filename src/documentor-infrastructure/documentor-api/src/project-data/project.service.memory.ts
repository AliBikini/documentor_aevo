import { Project } from "../../../../documentor-core/documentor-core";
import { IProjectService } from "./iproject.service";
import { DtoProjectCreate, DtoProjectUpdate, DtoProjectDelete } from "../../../../documentor-core/documentor-core";

export class ProjectServiceMemory implements IProjectService
{
    private projects: Project[];

    constructor()
    {
        this.projects = [
            new Project("0", "Project1", "An Employer", []),
            new Project("0", "Project1", "An Employer", []),
        ];
    }
    create(project: DtoProjectCreate): Promise<Project | undefined> {
        throw new Error("Method not implemented.");
    }
    getAll(): Promise<Project[]> {
        throw new Error("Method not implemented.");
    }
    getAllFromProject(idProject: string): Promise<Project[]> {
        throw new Error("Method not implemented.");
    }
    get(id: string): Promise<Project | undefined> {
        throw new Error("Method not implemented.");
    }
    update(project: DtoProjectUpdate): Promise<Project | undefined> {
        throw new Error("Method not implemented.");
    }
    delete(project: DtoProjectDelete): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

    
}