import { AfterViewInit, Component, Input, OnDestroy, OnInit } from "@angular/core";
import { TDocplateModule, TModuleDataValue } from "../../../../../documentor-core/documentor-core";
import { DocplateModuleEditor } from "../docplate.module.editor";
import { DocplateService } from "../../services/docplate.service";
import { Observable, Subject } from "rxjs";
import { ToastService } from "../../services/toast.service";

export enum DocModuleComponentBaseChangeType
{
    Change,
    VersionChange
}

@Component({
    template: ''
})
export abstract class DocModuleComponentBase implements OnDestroy, OnInit
{
    @Input()
    public docModuleEditor!: DocplateModuleEditor;
    private _isUnappliedChanges: boolean;
    private _isEdited: boolean;
    private _dataValues: DocModuleComponentDataValue[];
    private _dataValueTitle: DocModuleComponentDataValue | undefined;
    protected _docplateService: DocplateService;
    protected _toastService: ToastService;

    protected _versionCount: number;
    protected _changeTypeCurrent: DocModuleComponentBaseChangeType;
    protected _indexVersionCurrent: number;
    protected _indexVersionSavedLast: number;
    
    private _isEditedSubject: Subject<boolean> = new Subject();
    public isEdited$: Observable<boolean> = this._isEditedSubject.asObservable();

    private _stateDataSubject: Subject<TDocModuleComponentBaseStateData> = new Subject();
    public stateData$: Observable<TDocModuleComponentBaseStateData> = this._stateDataSubject.asObservable();

    constructor(docplateService: DocplateService, toastService: ToastService)
    {
        this._docplateService = docplateService;
        this._toastService = toastService;
        this._isUnappliedChanges = false;
        this._isEdited = false;
        this._dataValues = [];
        this._versionCount = 0;
        this._indexVersionCurrent = 0;
        this._indexVersionSavedLast = 0;
        this._changeTypeCurrent = DocModuleComponentBaseChangeType.Change;
    }

    public ngOnInit(): void {
        this.docModuleEditor.docModuleComponent = this;
        //this._docplateService.registerDocModuleComponentEditing(this);
    }

    public ngOnDestroy(): void 
    {
        this.emitStateData();
    }

    private emitStateData()
    {
        const stateData: TDocModuleComponentBaseStateData = {
            dataValues: this._dataValues,
            changeTypeCurrent: this._changeTypeCurrent,
            docModuleEditor: this.docModuleEditor,
            indexVersionCurrent: this._indexVersionCurrent,
            indexVersionSavedLast: this._indexVersionSavedLast,
            isEdited: this._isEdited,
            isUnappliedChanges: this._isUnappliedChanges,
            versionCount: this._versionCount
        };

        this._stateDataSubject.next(stateData);
    }

    public applyStateData(stateData: TDocModuleComponentBaseStateData)
    {
        this._dataValues = stateData.dataValues;
        this._changeTypeCurrent = stateData.changeTypeCurrent;
        //this.docModuleEditor = stateData.docModuleEditor;
        this._indexVersionCurrent = stateData.indexVersionSavedLast;
        this._indexVersionSavedLast = stateData.indexVersionSavedLast;
        this._isEdited = stateData.isEdited;
        //this._isUnappliedChanges = stateData.isUnappliedChanges;
        this._versionCount = stateData.versionCount;
    }

    public createDataValue(key: string, valueDefault: any) : DocModuleComponentDataValue
    {
        const dataValueExisting = this.getDataValue(key);

        if (dataValueExisting)
        {
            return dataValueExisting;
        }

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
        if (this._isUnappliedChanges)
        {
            this.handleCancelChanges();
            this._isUnappliedChanges = false;
            this._indexVersionCurrent = this._indexVersionSavedLast;
        }
    }

    public applyChanges()
    {
        if (this._isUnappliedChanges)
        {
            if (!this.docModuleEditor.isEditable)
            {
                this._toastService.showToast({text: 'Kan on-bewerkbare modules niet bewerken', classname: 'bg-danger text-white'});
                return;
            }

            this.handleApplyChanges();

            if (this._changeTypeCurrent == DocModuleComponentBaseChangeType.Change)
            {
                for (let index = 0; index < this._dataValues.length; index++) 
                {
                    const element = this._dataValues[index];
                    element.removeHistoryFromIndexOnwards(this._indexVersionCurrent + 1);
                    element.addCurrentValueToHistory();
                    element.logHistory();
                }

                this._versionCount++;

                if (this._indexVersionCurrent != 0)
                {
                    this._versionCount -= this._indexVersionCurrent;
                    this._indexVersionCurrent = 0;
                }
            }

            this._docplateService.emitEdited();
            this._isEdited = true;
            this._isEditedSubject.next(this._isEdited);
            this._isUnappliedChanges = false;
            this._indexVersionSavedLast = this._indexVersionCurrent;

            if (this._indexVersionSavedLast == this._versionCount)
            {
                this.isEdited = false;
            }
        }
    }

    public undo()
    {
        if (!this.docModuleEditor.isEditable)
        {
            return;
        }

        this._indexVersionCurrent++;

        if (this._indexVersionCurrent > this._versionCount)
        {
            this._indexVersionCurrent = this._versionCount;
        }

        this.versionChange();
    }

    public redo()
    {
        if (!this.docModuleEditor.isEditable)
        {
            return;
        }

        this._indexVersionCurrent--;

        if (this._indexVersionCurrent < 0)
        {
            this._indexVersionCurrent = 0;
        }

        this.versionChange();
    }

    private versionChange()
    {
        this.handleVersionChange(this._indexVersionCurrent);
        this.markUnappliedChanges(DocModuleComponentBaseChangeType.VersionChange);
        this._docplateService.emitEdited();
    }

    public reset()
    {
        this.cancelChanges();
        
        this._indexVersionCurrent = this._versionCount;
        this.versionChange();

        // for (let index = 0; index < this._dataValues.length; index++) 
        // {
        //     const element = this._dataValues[index];
        //     element.removeHistoryFromIndexOnwards(0);
        // }

        // this._versionCount = 0;
        // this._indexVersionCurrent = 0;
        // this._indexVersionSavedLast = 0;

        //this._isEdited = false;
        //this._isEditedSubject.next(this._isEdited);
    }

    protected abstract handleCancelChanges(): void
    protected abstract handleApplyChanges(): void
    protected abstract handleVersionChange(indexVersion: number): void
    
    protected markUnappliedChanges(changeType: DocModuleComponentBaseChangeType) : void
    {
        this._changeTypeCurrent = changeType;
        this._isUnappliedChanges = true;
    }

    public get isUnappliedChanges() : boolean {
        return this._isUnappliedChanges;
    }

    public get isUndoPossible() : boolean 
    {
        if (this._indexVersionCurrent < this._versionCount)
        {
            return true;
        }

        return false;
    }

    public get isRedoPossible() : boolean 
    {
        if (this._indexVersionCurrent > 0)
        {
            return true;
        }

        return false;
    }

    public get isEdited() : boolean {
        return this._isEdited;
    }

    public set isEdited(v: boolean) {
        this._isEdited = v;
    }

    protected setTitleDataValue(dataValue: DocModuleComponentDataValue | undefined)
    {
        this._dataValueTitle = dataValue;
    }

    public get dataValueTitle() : DocModuleComponentDataValue | undefined {
        return this._dataValueTitle;
    }

    public get titleDocModule() : string | undefined
    {
        if (this._dataValueTitle)
        {
            return this._dataValueTitle.getValueDataValue();
        }

        return this.getNameModule();
    }

    protected abstract getNameModule(): string;
    protected abstract getIsOpenable(): boolean;

    public get isOpenable(): boolean
    {
        return this.getIsOpenable();
    }

    public get nameDocModule() : string
    {
        let name: string = this.getNameModule();

        if (this._dataValueTitle)
        {
            name = name + ": " + this._dataValueTitle.getValueDataValue();
        }

        if (this.isUnappliedChanges)
        {
            name = "* " + name;
        }

        return name;
    }

    protected getHeadingNumber(): number
    {
        let headerNumber = 1;
        let docModuleCurrent = this.docModuleEditor?.docplateModuleEditorParent;
    
        while (docModuleCurrent)
        {
          headerNumber++;
          docModuleCurrent = docModuleCurrent.docplateModuleEditorParent;
        }
    
        return headerNumber;
    }
}

export class DocModuleComponentDataValue
{
    private _key: string;
    private _valueDefault: string;
    private _dataValue: TModuleDataValue | undefined;
    private _valueHistory: any[] = [];

    constructor(key: string, valueDefault: any, docModule: TDocplateModule)
    {
        this._key = key;
        this._valueDefault = valueDefault;
        this._valueHistory = [];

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

        this.addCurrentValueToHistory();
    }

    public get key() : string 
    {
        if (this._dataValue)
        {
            return this._dataValue.key;
        }

        return this._key;
    }

    public setValue(value: any): void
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

    public addCurrentValueToHistory()
    {
        if (this._dataValue)
        {
            this._valueHistory.push(this._dataValue.value);
        }
    }

    public removeHistoryFromIndexOnwards(index: number)
    {
        this._valueHistory.splice(this._valueHistory.length + 1 - index);
    }

    public getValue(indexValue: number): any
    {
        if (this._valueHistory.length == 0)
        {
            return this._dataValue?.value;
        }

        if (indexValue >= this._valueHistory.length)
        {
            return this._valueHistory[0];
        }

        if (indexValue < 0)
        {
            return this._dataValue?.value;
        }

        return this._valueHistory[(this._valueHistory.length - 1) - indexValue];
    }

    public getValueDataValue() : any
    {
        return this._dataValue?.value;
    }

    public getValueHistoryCount(): number
    {
        return this._valueHistory.length;
    }

    public logHistory()
    {
        console.log("history: ");
        console.log(this._valueHistory);
    }
}

export type TDocModuleComponentBaseStateData = 
{
    docModuleEditor: DocplateModuleEditor;
    isUnappliedChanges: boolean;
    isEdited: boolean;
    dataValues: DocModuleComponentDataValue[];

    versionCount: number;
    changeTypeCurrent: DocModuleComponentBaseChangeType;
    indexVersionCurrent: number;
    indexVersionSavedLast: number;
}