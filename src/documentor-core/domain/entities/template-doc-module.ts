import { DocModuleValue } from "./doc-module-value";
import { Module } from "./module";
import { TemplateDoc } from "./template-doc";
import { TemplateModule } from "./template-module"

export class TemplateDocModule
{
    templateDoc!: TemplateDoc;
    module!: Module;
    values!: DocModuleValue[];

    constructor (templateDoc : TemplateDoc, module: Module, values: DocModuleValue[])
    {
        this.templateDoc = templateDoc;
        this.module = module;
        this.values = values;
    }

    getValue<T>(key: string) : T | undefined
    {
        let docValue : DocModuleValue | undefined;

        this.values.forEach(element => {
            if (element.key == key)
            {
                docValue = element;
                return;
            }
        });

        if (docValue == undefined)
        {
            return undefined;
        }

        let valueToReturn : T | undefined;

        try
        {
            valueToReturn = docValue.value as T;
        }
        catch(result)
        {
            valueToReturn = undefined;
        }

        return valueToReturn;
    }

    getValues<T>(key: string) : T[] | undefined
    {
        let docValues : DocModuleValue[] = [];

        this.values.forEach(element => {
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
}