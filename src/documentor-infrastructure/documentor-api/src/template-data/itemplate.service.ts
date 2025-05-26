import {
  TTemplate,
  TTemplateCreate,
  TTemplateUpdate,
} from '../../../../documentor-core/documentor-core';

export interface ITemplateService {
  getAll(): Promise<TTemplate[]>;
  get(id: string): Promise<TTemplate | undefined>;
  create(templateCreate: TTemplateCreate): Promise<TTemplate | undefined>;
  update(
    id: string,
    templateUpdate: TTemplateUpdate,
  ): Promise<TTemplate | undefined>;
  delete(id: string): Promise<boolean>;
}
