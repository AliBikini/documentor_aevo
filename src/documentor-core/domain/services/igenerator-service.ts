import { TDocplate } from "../entities/docplate";

export interface IGeneratorService
{
    getDOCX(docplate: TDocplate): Promise<Blob | undefined>;
    getPDF(docplate: TDocplate): Promise<Blob | undefined>;
}