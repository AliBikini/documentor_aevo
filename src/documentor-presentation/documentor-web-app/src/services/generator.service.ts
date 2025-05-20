import { Injectable } from "@angular/core";
import { IGeneratorService, TDocplate, TDocplateGenerate } from "../../../../documentor-core/documentor-core";
import { GeneratorServiceApi } from "../../../../documentor-infrastructure/documentor-infrastructure";
import { environment } from "../environments/environment";

@Injectable({providedIn: 'root'})
export class GeneratorService
{
    private generatorService: IGeneratorService

    constructor()
    {
        const tokenLocalStorage = localStorage.getItem('token');
        this.generatorService = new GeneratorServiceApi(environment.apiUrl, tokenLocalStorage);
    }

    public async getBlobDocx(docplateGenerate: TDocplateGenerate) : Promise<Blob | undefined>
    {
        return await this.generatorService.getDOCX(docplateGenerate);
    }

    public async getBlobPdf(docplateGenerate: TDocplateGenerate) : Promise<Blob | undefined>
    {
        return await this.generatorService.getPDF(docplateGenerate);
    }

    public async downloadDocx(docplateGenerate: TDocplateGenerate)
    {
        const blobResponse: Blob | undefined = await this.generatorService.getDOCX(docplateGenerate);

        if (blobResponse)
        {
            await this.downloadBlobFile(blobResponse, 'file.docx');
        }
    }

    public async downloadPdf(docplateGenerate: TDocplateGenerate)
    {
        const blobResponse: Blob | undefined = await this.generatorService.getPDF(docplateGenerate);

        if (blobResponse)
        {
            await this.downloadBlobFile(blobResponse, 'file.pdf');
        }
    }

    public async downloadPersistedDocx(idDocplate: string, idRevision: string)
    {
        const blobResponse: Blob | undefined = await this.generatorService.getPersistedDOCX(idDocplate, idRevision);

        if (blobResponse)
        {
            await this.downloadBlobFile(blobResponse, 'file.docx');
        }
    }

    public async downloadPersistedPdf(idDocplate: string, idRevision: string)
    {
        const blobResponse: Blob | undefined = await this.generatorService.getPersistedPDF(idDocplate, idRevision);

        if (blobResponse)
        {
            await this.downloadBlobFile(blobResponse, 'file.pdf');
        }
    }

    private async downloadBlobFile(blob: Blob, nameFile: string)
    {
        if (blob)
        {
            console.log(blob);

            const a = document.createElement('a');
            const objectUrl = URL.createObjectURL(blob);
            a.href = objectUrl;
            a.download = nameFile;
            a.click();
            URL.revokeObjectURL(objectUrl);
        }
    }
}