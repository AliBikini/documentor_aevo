import {
  TRequirement,
  TRequirementCreate,
  TRequirementUpdate,
} from '../../../../documentor-core/documentor-core';

export interface IRequirementService {
  create(
    requirementCreate: TRequirementCreate,
  ): Promise<TRequirement | undefined>;
  getAll(): Promise<TRequirement[]>;
  getAllFromProject(idProject: string): Promise<TRequirement[]>;
  get(id: string): Promise<TRequirement | undefined>;
  update(
    requirementUpdate: TRequirementUpdate,
  ): Promise<TRequirement | undefined>;
  delete(id: string): Promise<boolean>;
}
