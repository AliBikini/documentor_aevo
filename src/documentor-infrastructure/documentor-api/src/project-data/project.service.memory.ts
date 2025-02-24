import { IProjectService } from "./iproject.service";
import { TProjectCreate, TProjectUpdate } from "../../../../documentor-core/documentor-core";
import { TProject } from "../../../../documentor-core/domain/entities/project";

export class ProjectServiceMemory implements IProjectService
{
    private projects: TProject[];

    constructor()
    {
        this.projects = 
        [
            {
                id: "0",
                name: "Project1",
                employer: "Employer",
                requirements: []
            },
            {
                id: "1",
                name: "Project2",
                employer: "Another Employer",
                requirements: []
            }
        ];
    }

    create(project: TProjectCreate): Promise<TProject | undefined> {
        throw new Error("Method not implemented.");
    }
    async getAll(): Promise<TProject[]> {
        return this.projects;
    }
    async get(id: string): Promise<TProject | undefined> {
        let result: TProject | undefined;

        this.projects.forEach(element => {
            if (element.id == id)
            {
                result = element;
                return;
            }
        });

        return result;
    }
    update(project: TProjectUpdate): Promise<TProject | undefined> {
        throw new Error("Method not implemented.");
    }
    delete(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

    
}