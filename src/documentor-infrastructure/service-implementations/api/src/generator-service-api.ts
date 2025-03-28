import axios, { AxiosResponse } from "axios";
import { TDocplate, IGeneratorService } from "../../../../documentor-core/documentor-core";

export class GeneratorServiceApi implements IGeneratorService
{
    private endPoint: string;
    private token: string | null;

    constructor(endPoint: string, token: string | null)
    {
        this.endPoint = endPoint;
        this.token = token;
    }

    async getDOCX(docplate: TDocplate): Promise<Blob | undefined> 
    {
        const response: AxiosResponse = await axios.post('http://localhost:3005/generator/docx', { docplate }, {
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

    async getPDF(docplate: TDocplate): Promise<Blob | undefined> 
    {
        const response: AxiosResponse = await axios.post('http://localhost:3005/generator/pdf', { docplate }, {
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