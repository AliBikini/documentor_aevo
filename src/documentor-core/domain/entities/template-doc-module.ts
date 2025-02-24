import { DocModuleValue, TDocModuleValue } from "./doc-module-value";
import { Module, TModule } from "./module";
import { TemplateDoc, TTemplateDoc } from "./template-doc";
import { TemplateModule } from "./template-module"

export class TemplateDocModule implements TTemplateDocModule
{
    private _templateDoc!: TemplateDoc;
    private _module!: Module;
    private _values!: DocModuleValue[];

    constructor (module: Module, values: DocModuleValue[])
    {
        this._module = module;
        this._values = values;
    }

    getValue<T>(key: string, defaultValue?: T) : T | undefined
    {
        let docValue : DocModuleValue | undefined;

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
        let docValues : DocModuleValue[] = [];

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

    
    public get templateDoc() : TemplateDoc {
        return this._templateDoc;
    }
    public set templateDoc(v : TemplateDoc) {
        this._templateDoc = v;
    }
    
    public get module() : Module {
        return this._module;
    }
    public set module(v : Module) {
        this._module = v;
    }

    public get values() : DocModuleValue[] {
        return this._values;
    }
    public set values(v : DocModuleValue[]) {
        this._values = v;
    }
}

export type TTemplateDocModule = {
    templateDoc: TTemplateDoc;
    module: TModule;
    values: TDocModuleValue[];
}