import { Injectable } from "@angular/core";
import { IGeneratorService, TDocplate, TDocplateGenerate } from "../../../../documentor-core/documentor-core";
import { GeneratorServiceApi } from "../../../../documentor-infrastructure/documentor-infrastructure";
import { environment } from "../environments/environment";
import { from, map, Observable } from "rxjs";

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

    public downloadDocx(docplateGenerate: TDocplateGenerate)
    {
        const observable = from(this.generatorService.getDOCX(docplateGenerate))

        const observableNew = observable.pipe(map((blobResponse) => {
            if (blobResponse)
            {
                console.log('download');
                this.downloadBlobFile(blobResponse, 'file.docx');
                return true;
            }

            return false;
        }));

        return observableNew;
    }

    public async downloadPdf(docplateGenerate: TDocplateGenerate)
    {
        const observable = from(this.generatorService.getPDF(docplateGenerate))

        const observableNew = observable.pipe(map((blobResponse) => {
            if (blobResponse)
            {
                console.log('download');
                this.downloadBlobFile(blobResponse, 'file.pdf');
                return true;
            }

            return false;
        }));

        return observableNew;
    }

    private downloadBlobFile(blob: Blob, nameFile: string)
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