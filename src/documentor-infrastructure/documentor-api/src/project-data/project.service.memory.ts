import { Project } from "../../../../documentor-core/documentor-core";
import { IProjectService } from "./iproject.service";
import { DtoProjectCreate, DtoProjectUpdate } from "../../../../documentor-core/documentor-core";

export class ProjectServiceMemory implements IProjectService
{
    private projects: Project[];

    constructor()
    {
        this.projects = [
            new Project("0", "Project1", "An Employer", []),
            new Project("1", "Project2", "A second Employer", []),
        ];
    }
    create(project: DtoProjectCreate): Promise<Project | undefined> {
        throw new Error("Method not implemented.");
    }
    async getAll(): Promise<Project[]> {
        return this.projects;
    }
    async get(id: string): Promise<Project | undefined> {
        let result: Project | undefined;

        this.projects.forEach(element => {
            if (element.id == id)
            {
                result = element;
                return;
            }
        });

        return result;
    }
    update(project: DtoProjectUpdate): Promise<Project | undefined> {
        throw new Error("Method not implemented.");
    }
    delete(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

    
}