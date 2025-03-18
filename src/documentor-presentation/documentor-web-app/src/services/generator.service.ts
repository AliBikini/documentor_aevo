import { Injectable } from "@angular/core";
import { IGeneratorService, TDocplate } from "../../../../documentor-core/documentor-core";
import { GeneratorServiceApi } from "../../../../documentor-infrastructure/documentor-infrastructure";

@Injectable()
export class GeneratorService
{
    private generatorService: IGeneratorService

    constructor()
    {
        const tokenLocalStorage = localStorage.getItem('token');
        this.generatorService = new GeneratorServiceApi('http://localhost:3005', tokenLocalStorage);
    }

    public async downloadDocplate(docplate: TDocplate)
    {
        const blobResponse: Blob | undefined = await this.generatorService.getDOCXDocumentData(docplate);

        if (blobResponse)
        {
            console.log(blobResponse);

            const a = document.createElement('a');
            const objectUrl = URL.createObjectURL(blobResponse);
            a.href = objectUrl;
            a.download = 'file.docx';
            a.click();
            URL.revokeObjectURL(objectUrl);
        }
    }
}