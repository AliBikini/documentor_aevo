import axios, { AxiosResponse } from 'axios';

export class ApiHttpService 
{
    private apiUrl: string;

    constructor(apiUrl: string)
    {
        this.apiUrl = apiUrl;
    }

    public async getAll<T>(endPoint: string, token?: string | null): Promise<T[]> {
        const endPointTotal = this.apiUrl + "/" + endPoint;

        const result: AxiosResponse = await axios.get(endPointTotal, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token,
            },
        });

        return result.data as T[];
    }

    public async get<T>(endPoint: string, token?: string | null, contentType: string = 'application/json'): Promise<T> {
        const endPointTotal = this.apiUrl + "/" + endPoint;

        const result: AxiosResponse = await axios.get(endPointTotal, {
            headers: {
                'Content-Type': contentType,
                'Authorization': 'Bearer ' + token,
            },
        });

        return result.data as T;
    }

    public async update<T>(endPoint: string, token?: string | null, data?: any): Promise<T> {
        const endPointTotal = this.apiUrl + "/" + endPoint;

        const result: AxiosResponse = await axios.put(endPointTotal, data, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token,
            },
        });

        return result.data as T;
    }

    public async post<T>(endPoint: string, token?: string | null, data?: any): Promise<T> {
        const endPointTotal = this.apiUrl + "/" + endPoint;

        const result: AxiosResponse = await axios.post(endPointTotal, data, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token,
            },
        });

        return result.data as T;
    }

    public async put<T>(endPoint: string, token?: string | null, data?: any): Promise<T> {
        const endPointTotal = this.apiUrl + "/" + endPoint;

        const result: AxiosResponse = await axios.put(endPointTotal, data, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token,
            },
        });

        return result.data as T;
    }

    public async delete<T>(endPoint: string, token?: string | null): Promise<T> {
        const endPointTotal = this.apiUrl + "/" + endPoint;

        const result: AxiosResponse = await axios.delete(endPointTotal, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer ' + token,
            },
        });

        return result.data as T;
    }
}