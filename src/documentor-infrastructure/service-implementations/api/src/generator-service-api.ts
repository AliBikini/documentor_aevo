import axios, { AxiosResponse } from "axios";
import { TDocplate, IGeneratorService, TDocplateRevision, TDocplateGenerate } from "../../../../documentor-core/documentor-core";

export class GeneratorServiceApi implements IGeneratorService
{
    private endPoint: string;
    private token: string | null;

    constructor(endPoint: string, token: string | null)
    {
        this.endPoint = endPoint;
        this.token = token;
    }

    async getDOCX(docplateGenerate: TDocplateGenerate): Promise<Blob | undefined> 
    {
        const response: AxiosResponse = await axios.post(this.endPoint + '/generator/docx', { docplateGenerate: docplateGenerate }, {
            headers: {
                'Authorization': 'Bearer ' + localStorage.getItem('token'),
            },
            responseType: 'blob',
         });

        if (response)
        {
            return response.data;
        }

        return undefined;
    }

    async getPDF(docplateGenerate: TDocplateGenerate): Promise<Blob | undefined> 
    {
        const response: AxiosResponse = await axios.post(this.endPoint + '/generator/pdf', { docplateGenerate: docplateGenerate }, {
            headers: {
                'Authorization': 'Bearer ' + localStorage.getItem('token'),
            },
            responseType: 'blob',
         });

        if (response)
        {
            return response.data;
        }

        return undefined;
    }

    async getPersistedDOCX(idDocplate: string, idRevision: string): Promise<Blob | undefined> 
    {
        const response: AxiosResponse = await axios.get(this.endPoint + `/generator/${idDocplate}/${idRevision}/docx`, {
            headers: {
                'Authorization': 'Bearer ' + localStorage.getItem('token'),
            },
            responseType: 'blob',
         });

        if (response)
        {
            return response.data;
        }

        return undefined;
    }

    async getPersistedPDF(idDocplate: string, idRevision: string): Promise<Blob | undefined> 
    {
        const response: AxiosResponse = await axios.get(this.endPoint + `/generator/${idDocplate}/${idRevision}/pdf`, {
            headers: {
                'Authorization': 'Bearer ' + localStorage.getItem('token'),
            },
            responseType: 'blob',
         });

        if (response)
        {
            return response.data;
        }

        return undefined;
    }
}