import { Inject } from "@nestjs/common";
import { TProjectCreate, TProject, TProjectUpdate } from "../../../../documentor-core/documentor-core";
import { IProjectService } from "./iproject.service";
import { SqlConnection } from "src/sqlConnection/sql.connection";

export class ProjectServiceSql implements IProjectService
{
    constructor(@Inject()private conn: SqlConnection)
    {
        
    }

    create(project: TProjectCreate): Promise<TProject | undefined> 
    {
        throw new Error("Method not implemented.");
    }

    async getAll(): Promise<TProject[]> 
    {
        return await this.conn.executeSql("SELECT * FROM \"project\"").then(async (result: any[]) => 
        {
            if (result.length == 0)
            {
                return [];
            }

            const projectsResult: TProject[] = [];
            
            for (let index = 0; index < result.length; index++) 
            {
                const element = result[index];

                const project: TProject = 
                {
                    id: element[0].value,
                    name: element[1].value,
                    employer: element[2].value
                }

                projectsResult.push(project);
            }
            
            return projectsResult;
        });
    }

    async get(id: string): Promise<TProject | undefined> 
    {
        return await this.conn.executeSql(`SELECT * FROM \"project\" WHERE id = '${id}'`).then(async (result: any[]) => 
        {
            if (result.length == 0)
            {
                return undefined;
            }

            const projectResult: TProject = {
                id: result[0][0].value,
                name: result[0][1].value,
                employer: result[0][2].value
            }
            
            return projectResult;
        });
    }

    update(project: TProjectUpdate): Promise<TProject | undefined> {
        throw new Error("Method not implemented.");
    }
    delete(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
    
}