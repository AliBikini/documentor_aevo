import { Requirement } from "../../../../documentor-core/documentor-core";
import { DtoRequirementCreate, DtoRequirementDelete, DtoRequirementUpdate } from "../../../../documentor-core/documentor-core";

export interface IRequirementService
{
    create(requirement: DtoRequirementCreate): Promise<Requirement | undefined>
    getAll(): Promise<Requirement[]>
    getAllFromProject(idProject: string): Promise<Requirement[]>
    get(id: string): Promise<Requirement | undefined>
    update(requirement: DtoRequirementUpdate) : Promise<Requirement | undefined>
    delete(requirement: DtoRequirementDelete) : Promise<boolean>
}