import { Injectable } from "@angular/core";
import { IGeneratorService, TDocplate } from "../../../../documentor-core/documentor-core";
import { GeneratorServiceApi } from "../../../../documentor-infrastructure/documentor-infrastructure";
import { environment } from "../environments/environment.development";

@Injectable({providedIn: 'root'})
export class GeneratorService
{
    private generatorService: IGeneratorService

    constructor()
    {
        const tokenLocalStorage = localStorage.getItem('token');
        console.log(environment.apiUrl);
        this.generatorService = new GeneratorServiceApi(environment.apiUrl, tokenLocalStorage);
    }

    public async getBlobDocx(docplate: TDocplate) : Promise<Blob | undefined>
    {
        return await this.generatorService.getDOCX(docplate);
    }

    public async getBlobPdf(docplate: TDocplate) : Promise<Blob | undefined>
    {
        return await this.generatorService.getPDF(docplate);
    }

    public async downloadDocx(docplate: TDocplate)
    {
        const blobResponse: Blob | undefined = await this.generatorService.getDOCX(docplate);

        if (blobResponse)
        {
            const a = document.createElement('a');
            const objectUrl = URL.createObjectURL(blobResponse as Blob);
            a.href = objectUrl;
            a.download = 'file.docx';
            a.click();
            URL.revokeObjectURL(objectUrl);
        }
    }

    public async downloadPdf(docplate: TDocplate)
    {
        const blobResponse: Blob | undefined = await this.generatorService.getPDF(docplate);

        if (blobResponse)
        {
            console.log(blobResponse);

            const a = document.createElement('a');
            const objectUrl = URL.createObjectURL(blobResponse);
            a.href = objectUrl;
            a.download = 'file.pdf';
            a.click();
            URL.revokeObjectURL(objectUrl);
        }
    }
}