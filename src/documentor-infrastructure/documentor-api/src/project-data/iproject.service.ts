import {
  TProject,
  TProjectCreate,
  TProjectUpdate,
} from '../../../../documentor-core/domain/entities/project';

export interface IProjectService {
  create(project: TProjectCreate): Promise<TProject | undefined>;
  getAll(): Promise<TProject[]>;
  get(id: string): Promise<TProject | undefined>;
  update(project: TProjectUpdate): Promise<TProject | undefined>;
  delete(id: string): Promise<boolean>;
}
