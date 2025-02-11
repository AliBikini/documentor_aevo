import { DtoRequirementCreate, DtoRequirementUpdate, Requirement } from "../entities/requirement"

export interface IRepositoryRequirement
{
    get(id: string): Promise<Requirement>
    getAll(): Promise<Requirement[]>
    create(requirementCreate: DtoRequirementCreate): Promise<Requirement>
    update(requirementUpdate: DtoRequirementUpdate): Promise<Requirement | undefined>
    delete(id: string): Promise<boolean>
}