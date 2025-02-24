import { DocModuleValue, TDocModuleValue } from "./doc-module-value";
import { Module, TModule } from "./module";
import { TemplateDoc, TTemplateDoc } from "./template-doc";
import { TemplateModule } from "./template-module"

export class TemplateDocModule implements TTemplateDocModule
{
    private _templateDoc!: TTemplateDoc;
    private _module!: TModule;
    private _values!: TDocModuleValue[];

    constructor (tTemplateDocModule: TTemplateDocModule)
    {
        this._templateDoc = tTemplateDocModule.templateDoc;
        this._module = tTemplateDocModule.module;
        this._values = tTemplateDocModule.values;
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
    
    public get module() : TModule {
        return this._module;
    }
    public set module(v : TModule) {
        this._module = v;
    }

    public get values() : TDocModuleValue[] {
        return this._values;
    }
    public set values(v : TDocModuleValue[]) {
        this._values = v;
    }
}

export type TTemplateDocModule = {
    templateDoc: TTemplateDoc;
    module: TModule;
    values: TDocModuleValue[];
}