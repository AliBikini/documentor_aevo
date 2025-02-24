export class DocModuleValue
{
    private _key: string;
    private _value : any;

    constructor(key: string, value: any)
    {
        this._key = key;
        this._value = value;
    }

    public get key() : string {
        return this._key;
    }
    public set key(v : string) {
        this._key = v;
    }
    public get value() : any {
        return this._value;
    }
    public set value(v : any) {
        this._value = v;
    }
}

export type TDocModuleValue = {
    key: string;
    value: any;
}