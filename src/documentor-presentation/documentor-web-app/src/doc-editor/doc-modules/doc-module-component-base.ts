import { Component, Input } from "@angular/core";
import { TDocplateModule, TModuleDataValue } from "../../../../../documentor-core/documentor-core";
import { DocplateModuleEditor } from "../docplate.module.editor";
import { DocplateService } from "../../services/docplate.service";

@Component({
    template: ''
})
export abstract class DocModuleComponentBase
{
    @Input()
    public docModuleEditor!: DocplateModuleEditor;
    protected _isUnsavedChanges: boolean;
    private _dataValues: DocModuleComponentDataValue[];
    protected _docplateService: DocplateService;
    
    constructor(docplateService: DocplateService)
    {
        this._docplateService = docplateService;
        this._isUnsavedChanges = false;
        this._dataValues = [];
    }

    public createDataValue(key: string, valueDefault: any) : DocModuleComponentDataValue | undefined
    {
        const dataValue = new DocModuleComponentDataValue(key, valueDefault, this.docModuleEditor!.docplateModule);
        this._dataValues.push(dataValue);
        return dataValue;
    }

    public getDataValue(key: string) : DocModuleComponentDataValue | undefined
    {
        for (let index = 0; index < this._dataValues.length; index++) 
        {
            const element = this._dataValues[index];
            if (element.key == key)
            {
                return element;
            }
        }

        return undefined;
    }

    public cancelChanges()
    {
        if (this._isUnsavedChanges)
        {
            this.handleCancelChanges();
            this._isUnsavedChanges = false;
        }
    }

    public saveChanges()
    {
        if (this._isUnsavedChanges)
        {
            this.handleSaveChanges();
            this._docplateService.emitEdited();
            this._isUnsavedChanges = false;
        }
    }

    public undo()
    {
        this.handleUndo();
        this._docplateService.emitEdited();
    }

    protected abstract handleCancelChanges(): void
    protected abstract handleSaveChanges(): void
    protected abstract handleUndo(): void
    
    protected markUnsavedChanges() : void
    {
        this._isUnsavedChanges = true;
    }

    public get isUnsavedChanges() : boolean {
        return this._isUnsavedChanges;
    }
}

export class DocModuleComponentDataValue
{
    private _key: string;
    private _valueDefault: string;
    private _dataValue: TModuleDataValue | undefined;

    constructor(key: string, valueDefault: any, docModule: TDocplateModule)
    {
        this._key = key;
        this._valueDefault = valueDefault;

        this.initialize(docModule);
    }

    public initialize(docModule: TDocplateModule) : void
    {
        if (docModule.moduleData == undefined)
        {
            docModule.moduleData = {
                values: []
            }
        }

        for (let index = 0; index < docModule.moduleData.values.length; index++) {
            const dataValue: TModuleDataValue = docModule.moduleData.values[index];
            
            if (dataValue.key == this._key)
            {
                this._dataValue = dataValue;
                break;
            }
        }
    
        if (this._dataValue == undefined)
        {
            const dataValueNew: TModuleDataValue = { key: this._key, value: this._valueDefault };
            docModule.moduleData.values.push(dataValueNew);
            this._dataValue = dataValueNew;
        }
    }

    public get key() : string 
    {
        if (this._dataValue)
        {
            return this._dataValue.key;
        }

        return this._key;
    }

    public get value() : any 
    {
        if (this._dataValue)
        {
            return this._dataValue.value;
        }

        return this._valueDefault;
    }

    public set value(value: any)
    {
        if (this._dataValue)
        {
            this._dataValue.value = value;
        }
        else
        {
            console.error("No datavalue, key: " + this._key);
        }
    }
}