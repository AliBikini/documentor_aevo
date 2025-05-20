import { TModuleData, TModuleDataValue, TModuleTemplateData } from "./module-data";

export class DocplateModule implements TDocplateModule
{
    private _uid: number;
    private _uidParent: number | undefined;
    private _idModule: string;
    private _position: number;
    private _moduleData: TModuleData | undefined;
    private _moduleTemplateData: TModuleTemplateData | undefined;

    constructor (tDocplateModule: TDocplateModule)
    {
        this._uid = tDocplateModule.uid;
        this._uidParent = tDocplateModule.uidParent;
        this._idModule = tDocplateModule.uidModule;
        this._position = tDocplateModule.position;
        this._moduleData = tDocplateModule.moduleData;
        this._moduleTemplateData = tDocplateModule.moduleTemplateData;
    }

    getValue<T>(key: string, defaultValue?: T) : T | undefined
    {
        let docValue : TModuleDataValue | undefined;

        this._moduleData?.values.forEach(element => {
            if (element.key == key)
            {
                docValue = element;
                return;
            }
        });

        if (docValue == undefined)
        {
            return defaultValue;
        }

        let valueToReturn : T | undefined;

        try
        {
            valueToReturn = docValue.value as T;
        }
        catch(result)
        {
            valueToReturn = defaultValue;
        }

        return valueToReturn;
    }

    getValues<T>(key: string) : T[] | undefined
    {
        let docValues : TModuleDataValue[] = [];

        this._moduleData?.values.forEach(element => {
            if (element.key == key)
            {
                docValues.push(element);
                return;
            }
        });

        let valuesToReturn : T[] | undefined = [];

        docValues.forEach(element => {
            try
            {
                valuesToReturn!.push(element.value as T);
            }
            catch(result)
            {
                console.log("Cast error: " + result);
                valuesToReturn = undefined;
            }
        });

        return valuesToReturn;
    }

    public get uid() : number {
        return this._uid;
    }

    public get uidParent() : number | undefined {
        return this._uidParent;
    }

    public get uidModule() : string {
        return this._idModule;
    }
    public set uidModule(v : string) {
        this._idModule = v;
    }

    public get position() : number {
        return this._position;
    }
    public set position(v : number) {
        this._position = v;
    }
    
    public get moduleTemplateData() : TModuleTemplateData | undefined {
        return this._moduleTemplateData;
    }
    public set moduleTemplateData(v : TModuleTemplateData | undefined) {
        this._moduleTemplateData = v;
    }

    public get moduleData() : TModuleData | undefined {
        return this._moduleData;
    }
    public set moduleData(v : TModuleData | undefined) {
        this._moduleData = v;
    }
}

export type TDocplateModule = 
{
    uid: number;
    uidParent: number | undefined;
    uidModule: string;
    position: number;
    moduleData: TModuleData | undefined;
    moduleTemplateData: TModuleTemplateData | undefined;
}