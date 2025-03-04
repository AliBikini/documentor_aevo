import { DocModuleValue, TDocModuleValue } from "./doc-module-value";
import { Module, TModule } from "./module";
import { TemplateDoc, TTemplateDoc } from "./template-doc";
import { TemplateModule } from "./template-module"

export class TemplateDocModule implements TTemplateDocModule
{
    private _templateDoc!: TTemplateDoc;
    private _idModule!: string;
    private _values!: TDocModuleValue[];
    private _children: TTemplateDocModule[];

    constructor (tTemplateDocModule: TTemplateDocModule)
    {
        this._templateDoc = tTemplateDocModule.templateDoc;
        this._idModule = tTemplateDocModule.idModule;
        this._values = tTemplateDocModule.values;
        this._children = tTemplateDocModule.children;
    }

    getValue<T>(key: string, defaultValue?: T) : T | undefined
    {
        let docValue : TDocModuleValue | undefined;

        this._values.forEach(element => {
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
        let docValues : TDocModuleValue[] = [];

        this._values.forEach(element => {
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

    
    public get templateDoc() : TTemplateDoc {
        return this._templateDoc;
    }
    public set templateDoc(v : TTemplateDoc) {
        this._templateDoc = v;
    }
    
    public get idModule() : string {
        return this._idModule;
    }
    public set idModule(v : string) {
        this._idModule = v;
    }

    public get values() : TDocModuleValue[] {
        return this._values;
    }
    public set values(v : TDocModuleValue[]) {
        this._values = v;
    }

    public get children() : TTemplateDocModule[] {
        return this._children;
    }
    public set children(v : TTemplateDocModule[]) {
        this._children = v;
    }
}

export type TTemplateDocModule = {
    templateDoc: TTemplateDoc;
    idModule: string;
    values: TDocModuleValue[];
    children: TTemplateDocModule[];
}