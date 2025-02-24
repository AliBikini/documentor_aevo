import { TRequirementCreate, TRequirementUpdate, Requirement } from "../entities/requirement"

export interface IRepositoryRequirement
{
    get(id: string): Promise<Requirement>
    getAll(): Promise<Requirement[]>
    create(requirementCreate: TRequirementCreate): Promise<Requirement>
    update(requirementUpdate: TRequirementUpdate): Promise<Requirement | undefined>
    delete(id: string): Promise<boolean>
}