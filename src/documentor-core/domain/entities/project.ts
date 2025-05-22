import { TRequirement } from "./requirement";

export type TProject = 
{
    id: string;
    name: string;
    employer: string;
}

export type TProjectCreate = 
{
    name: string;
    employer: string;
    requirements: TRequirement;
}

export type TProjectUpdate = 
{
    name: string;
    employer: string;
    requirements: TRequirement;
}