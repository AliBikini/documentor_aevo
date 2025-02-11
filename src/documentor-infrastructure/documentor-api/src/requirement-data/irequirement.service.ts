import { Requirement, DtoRequirementCreate, DtoRequirementUpdate } from "../../../../documentor-core/documentor-core";

export interface IRequirementService
{
    create(requirementCreate: DtoRequirementCreate): Promise<Requirement | undefined>
    getAll(): Promise<Requirement[]>
    getAllFromProject(idProject: string): Promise<Requirement[]>
    get(id: string): Promise<Requirement | undefined>
    update(requirementUpdate: DtoRequirementUpdate) : Promise<Requirement | undefined>
    delete(id: string) : Promise<boolean>
}