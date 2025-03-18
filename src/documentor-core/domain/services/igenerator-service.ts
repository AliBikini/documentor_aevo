import { TDocplate } from "../entities/docplate";

export interface IGeneratorService
{
    getDOCXDocumentData(docplate: TDocplate): Promise<Blob | undefined>;
}