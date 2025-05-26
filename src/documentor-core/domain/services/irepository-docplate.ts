import {
  TDocplateCreate,
  TDocplateUpdate,
  TDocplate,
  TDocplateCreateBasedOnTemplate,
  TDocplateRevisionCreate,
  TDocplateRevisionUpdate,
  TDocplateRevisionDelete,
  TDocplateRevision,
} from "../entities/docplate";
import { TRequirement } from "../entities/requirement";

export interface IRepositoryDocplate {
  get(id: string): Promise<TDocplate>;
  getAll(): Promise<TDocplate[]>;
  create(docplateCreate: TDocplateCreate): Promise<TDocplate>;
  createBasedOnTemplate(
    docplateCreate: TDocplateCreateBasedOnTemplate
  ): Promise<TDocplate>;
  update(docplateUpdate: TDocplateUpdate): Promise<TDocplate | undefined>;
  delete(id: string): Promise<boolean>;
  getAllContainingRequirement(req: TRequirement): Promise<TDocplate[]>;
  getRequirementsInDocplate(docplate: TDocplate): Promise<TRequirement[]>;
  createRevision(
    revisionCreate: TDocplateRevisionCreate
  ): Promise<TDocplateRevision>;
  updateRevision(
    revisionUpdate: TDocplateRevisionUpdate
  ): Promise<TDocplateRevision>;
  deleteRevision(revisionDelete: TDocplateRevisionDelete): Promise<boolean>;
}
