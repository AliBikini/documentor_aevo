import axios, { AxiosResponse } from 'axios';

export class ApiHttpService 
{
    private apiUrl: string;

    constructor(apiUrl: string)
    {
        this.apiUrl = apiUrl;
    }

    public async getAll(endPoint: string, token?: string | null): Promise<any[]> {
        const endPointTotal = this.apiUrl + "/" + endPoint;
        console.log(`list ${endPoint}`);

        const result: AxiosResponse = await axios.get(endPointTotal, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token,
            },
        });

        return result.data;
    }

    public async get(endPoint: string, token?: string | null): Promise<any> {
        const endPointTotal = this.apiUrl + "/" + endPoint;
        console.log(`list ${endPoint}`);

        const result: AxiosResponse = await axios.get(endPointTotal, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token,
            },
        });

        return result.data;
    }
}