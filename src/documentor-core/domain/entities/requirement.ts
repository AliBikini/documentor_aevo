import { TProject } from "./project";

export type TRequirement = 
{
    id: string;
    project: TProject;
    code: string;
    title: string;
    description: string;
    requirementParent: TRequirement | undefined;
}

export type TRequirementCreate =
{
    code: string;
    project: TProject;
    title: string;
    description: string;
    requirementParent: TRequirement | undefined;
}

export type TRequirementUpdate = 
{
    id: string;
    code: string;
    title: string
    description: string;
    requirementParent: TRequirement | undefined;
}