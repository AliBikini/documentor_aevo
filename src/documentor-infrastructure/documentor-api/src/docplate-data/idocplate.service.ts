import {
  TDocplateCreate,
  TDocplateUpdate,
  TDocplate,
  TTemplate,
  TDocplateCreateBasedOnTemplate,
  TDocplateRevisionCreate,
  TDocplateRevision,
  TDocplateRevisionUpdate,
  TDocplateRevisionDelete,
} from '../../../../documentor-core/documentor-core';

export interface IDocplateService {
  getAll(): Promise<TDocplate[]>;
  get(id: string): Promise<TDocplate | undefined>;
  create(data: TDocplateCreate): Promise<TDocplate | undefined>;
  createBasedOnTemplate(
    data: TDocplateCreateBasedOnTemplate,
  ): Promise<TDocplate | undefined>;
  revisionCreate(
    data: TDocplateRevisionCreate,
  ): Promise<TDocplateRevision | undefined>;
  revisionUpdate(
    data: TDocplateRevisionUpdate,
  ): Promise<TDocplateRevision | undefined>;
  revisionDelete(data: TDocplateRevisionDelete): Promise<boolean>;
  update(id: string, data: TDocplateUpdate): Promise<TDocplate | undefined>;
  delete(id: string): Promise<boolean>;
}
