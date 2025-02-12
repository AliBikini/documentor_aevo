import { Injectable } from "@angular/core";
import { IRepositoryProject } from "../../../../documentor-core/documentor-core";
import { RepositoryProjectApi } from "../../../../documentor-infrastructure/documentor-infrastructure";

@Injectable({
    providedIn: 'root'
})
export class DependencyMappingService
{
    private dependencyMappings: TDependencyMapping[];

    constructor()
    {
        this.dependencyMappings = [];

        this.setDependency("RepositoryProject", RepositoryProjectApi);
    }

    public setDependency(key: any, value: any)
    {
        this.dependencyMappings.push({
            key: key,
            value: value
        });
    }

    public getDependency<T>(key: any) : T | undefined
    {
        let result: TDependencyMapping | undefined;

        this.dependencyMappings.forEach(element => 
        {
            if (element.key == key)
            {
                result = element;
                return;
            }
        });

        if (result != undefined)
        {
            try
            {
                return result.value as T;
            }
            catch (error)
            {
                console.log("Error: serviceKey found, but of different type");
                return undefined;
            }
        }

        console.log("Error: serviceKey not found");
        return result;
    }
}

export interface DependencyMapping<I, O>
{
    input: I;
    output: O;
    [key: string]: any;
}

export type DependencyMap<T> = {
 [K in keyof T] : { key: K, value: T[K] }
}[keyof T][];

export type TDependencyMapping = { key: any, value: any };