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
        const response: AxiosResponse = await axios.get('http://localhost:3005/generator/' + docplate.id + "/docx", {
            headers: {
                'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                'Authorization': 'Bearer ' + localStorage.getItem('token'),
            },
            responseType: "blob"
        });

        if (response)
        {
            return response.data as Blob;
        }

        return undefined;
    }

    async getPDF(docplate: TDocplate): Promise<Blob | undefined> 
    {
        const response: AxiosResponse = await axios.get('http://localhost:3005/generator/' + docplate.id + "/pdf", {
            headers: {
                'Content-Type': 'application/pdf',
                'Authorization': 'Bearer ' + localStorage.getItem('token'),
            },
            responseType: "blob"
        });

        if (response)
        {
            return response.data as Blob;
        }

        return undefined;
    }
}