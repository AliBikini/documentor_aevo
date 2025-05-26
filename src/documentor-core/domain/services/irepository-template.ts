import {
  TTemplateCreate,
  TTemplateUpdate,
  TTemplate,
} from "../entities/template";

export interface IRepositoryTemplate {
  get(id: string): Promise<TTemplate>;
  getAll(): Promise<TTemplate[]>;
  create(templateCreate: TTemplateCreate): Promise<TTemplate>;
  update(templateUpdate: TTemplateUpdate): Promise<TTemplate | undefined>;
  delete(id: string): Promise<boolean>;
}
