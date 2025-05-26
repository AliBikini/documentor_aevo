import {
  TRequirementCreate,
  TRequirementUpdate,
  TRequirement,
} from "../entities/requirement";

export interface IRepositoryRequirement {
  get(id: string): Promise<TRequirement>;
  getAll(): Promise<TRequirement[]>;
  getAllFromProject(idProject: string): Promise<TRequirement[]>;
  create(requirementCreate: TRequirementCreate): Promise<TRequirement>;
  update(
    requirementUpdate: TRequirementUpdate
  ): Promise<TRequirement | undefined>;
  delete(id: string): Promise<boolean>;
}
