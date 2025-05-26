import {
  TDocplate,
  TDocplateGenerate,
  TDocplateRevision,
} from "../entities/docplate";

export interface IGeneratorService {
  getDOCX(docplate: TDocplateGenerate): Promise<Blob | undefined>;
  getPDF(docplate: TDocplateGenerate): Promise<Blob | undefined>;

  getPersistedDOCX(
    idDocplate: string,
    idRevision: string
  ): Promise<Blob | undefined>;
  getPersistedPDF(
    idDocplate: string,
    idRevision: string
  ): Promise<Blob | undefined>;
}
