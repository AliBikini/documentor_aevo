import axios, { AxiosResponse } from 'axios';

export class ApiHttpService 
{
    private apiUrl: string;
    private resourceEndPoint: string;

    constructor(resourceEndPoint: string)
    {
        this.resourceEndPoint = resourceEndPoint;
        this.apiUrl = 'http://localhost:3005'
    }

    public async getAll<Type>(token?: string | null): Promise<Type[]> {
        const endPoint = this.apiUrl + "/" + this.resourceEndPoint;
        console.log(`list ${endPoint}`);

        const result: AxiosResponse = await axios.get(endPoint, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token,
            },
            
        });
        return result.data;
    }

    private getHeaders(token?: string) : any
    {

    }
}