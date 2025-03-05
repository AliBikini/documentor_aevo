import { TModuleData, TModuleDataValue, TModuleTemplateData } from "./module-data";

export class DocplateModule implements TDocplateModule
{
    private _idModule!: string;
    private _indexPosition: number;
    private _moduleData: TModuleData | undefined;
    private _moduleTemplateData: TModuleTemplateData | undefined;
    private _children: TDocplateModule[];

    constructor (tDocplateModule: TDocplateModule)
    {
        this._idModule = tDocplateModule.idModule;
        this._indexPosition = tDocplateModule.indexPosition;
        this._moduleData = tDocplateModule.moduleData;
        this._moduleTemplateData = tDocplateModule.moduleTemplateData;
        this._children = tDocplateModule.children;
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

    public get idModule() : string {
        return this._idModule;
    }
    public set idModule(v : string) {
        this._idModule = v;
    }

    public get indexPosition() : number {
        return this._indexPosition;
    }
    public set indexPosition(v : number) {
        this._indexPosition = v;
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

    public get children() : TDocplateModule[] {
        return this._children;
    }
    public set children(v : TDocplateModule[]) {
        this._children = v;
    }
}

export type TDocplateModule = {
    idModule: string;
    indexPosition: number;
    moduleData: TModuleData | undefined;
    moduleTemplateData: TModuleTemplateData | undefined;
    children: TDocplateModule[];
}