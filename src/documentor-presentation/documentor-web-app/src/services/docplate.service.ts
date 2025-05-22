import { Injectable } from "@angular/core";
import { RepositoryDocplateApi } from "../../../../documentor-infrastructure/documentor-infrastructure";
import { IRepositoryDocplate, TDocplate, TDocplateModule, TDocplateUpdate, TDtoModuleUidList, TRequirement, TTemplate } from "../../../../documentor-core/documentor-core";
import { from, lastValueFrom, map, Observable, Subject, Subscription } from "rxjs";
import { DocModuleComponentBase } from "../doc-editor/doc-modules/doc-module-component-base";
import { ApiHttpService } from "../../../../documentor-infrastructure/service-implementations/api/src/api.http.service";
import axios, { AxiosResponse } from "axios";
import { TDocplateCreate, TDocplateCreateBasedOnTemplate, TDocplateData, TDocplateRevision, TDocplateRevisionCreate, TDocplateRevisionDelete, TDocplateRevisionUpdate } from "../../../../documentor-core/domain/entities/docplate";
import { DocplateModuleEditor } from "../doc-editor/docplate.module.editor";
import { GeneratorService } from "./generator.service";
import { GlobalModalService } from "./global.modal.service";
import { environment } from "../environments/environment";

@Injectable({providedIn: 'root'})
export class DocplateService
{
    private docplateEditing: TDocplate | undefined;
    private docplateEditingSubject: Subject<TDocplate | undefined> = new Subject<TDocplate | undefined>
    public docplateEditing$: Observable<TDocplate | undefined> = this.docplateEditingSubject.asObservable();

    private docModulesEditor: DocplateModuleEditor[] | undefined;
    private docModulesEditorSubject: Subject<DocplateModuleEditor[]| undefined> = new Subject<DocplateModuleEditor[] | undefined>
    public docModulesEditor$: Observable<DocplateModuleEditor[]| undefined> = this.docModulesEditorSubject.asObservable();

    private docModuleComponentsEditing: DocModuleComponentBase[];
    private repo: IRepositoryDocplate;

    private docModuleComponentRegisteredSubject: Subject<DocModuleComponentBase> = new Subject<DocModuleComponentBase>();
    public docModuleComponentRegistered$: Observable<DocModuleComponentBase> = this.docModuleComponentRegisteredSubject.asObservable();

    private docplateEditingEditedSubject: Subject<TDocplate> = new Subject<TDocplate>
    public docplateEditingEdited$: Observable<TDocplate> = this.docplateEditingEditedSubject.asObservable();

    private docplateEditingSavedSubject: Subject<TDocplate> = new Subject<TDocplate>
    public docplateEditingSaved$: Observable<TDocplate> = this.docplateEditingSavedSubject.asObservable();

    private docModulesEditorShowing: DocplateModuleEditor[] = [];
    private docModulesEditorShowingSubject: Subject<DocplateModuleEditor[]> = new Subject<DocplateModuleEditor[]>
    public docModulesEditorShowing$: Observable<DocplateModuleEditor[]> = this.docModulesEditorShowingSubject.asObservable();

    private isDocplateUnsavedChanges: boolean = false;
    private isDocplateUnsavedChangesSubject: Subject<boolean> = new Subject<boolean>
    public isDocplateUnsavedChanges$: Observable<boolean> = this.isDocplateUnsavedChangesSubject.asObservable();

    private docModuleEditorCurrent: DocplateModuleEditor | undefined;
    private docModuleEditorCurrentSubject: Subject<DocplateModuleEditor| undefined> = new Subject<DocplateModuleEditor | undefined>
    public docModuleEditorCurrent$: Observable<DocplateModuleEditor| undefined> = this.docModuleEditorCurrentSubject.asObservable();

    private docplateEditingRevisionAddedSubject: Subject<TDocplateRevision> = new Subject<TDocplateRevision>;
    public docplateEditingRevisionAdded$: Observable<TDocplateRevision> = this.docplateEditingRevisionAddedSubject.asObservable();

    private previewCurrent: Blob | undefined;
    private previewCurrentSubject: Subject<Blob | undefined> = new Subject<Blob | undefined>
    public previewCurrent$: Observable<Blob | undefined> = this.previewCurrentSubject.asObservable();

    constructor(private generatorService: GeneratorService, private globalModalService: GlobalModalService)
    {
        this.docplateEditing = undefined;
        this.docModuleComponentsEditing = [];
        const tokenLocalStorage = localStorage.getItem('token');
        this.repo = new RepositoryDocplateApi(environment.apiUrl, tokenLocalStorage);
    }

    public getAll(): Observable<TDocplate[]>
    {
        return from(this.repo.getAll());
    }

    public get(idDocplate: string): Observable<TDocplate>
    {
        return from(this.repo.get(idDocplate));
    }

    public update(docplate: TDocplateUpdate): Observable<TDocplate | undefined>
    {
        return from(this.repo.update(docplate));
    }

    public async setDocplateEditing(docplate: TDocplate | undefined)
    {
        this.docModuleEditorCurrent = undefined;
        this.docModulesEditorShowing = []
        this.isDocplateUnsavedChanges = false;
        this.isDocplateUnsavedChangesSubject.next(this.isDocplateUnsavedChanges);

        this.docplateEditing = docplate;
        this.docplateEditingSubject.next(docplate);

        if (docplate)
        {
            await this.createDocModulesEditorFromDocplate();
            console.log('created:');
            console.log(this.docModulesEditor);
            this.docModulesEditorSubject.next(this.docModulesEditor);
        }
    }

    public getDocplateEditing(): TDocplate | undefined
    {
        return this.docplateEditing;
    }

    private async createDocModulesEditorFromDocplate() : Promise<void>
    {
        this.docModulesEditor = [];

        const docModules: TDocplateModule[] = this.docplateEditing!.docplateData.docplateModules;

        for (let index = 0; index < docModules.length; index++) 
        {
            await this.createAndAddDocModuleEditor(docModules[index]);
        }
    }

    public async createAndAddDocModuleEditor(docModule: TDocplateModule) : Promise<DocplateModuleEditor | undefined>
    {
        let docModuleEditorParent: DocplateModuleEditor | undefined;

        if (docModule.uidParent != undefined)
        {
            for (let index2 = 0; index2 < this.docModulesEditor!.length; index2++) {
                const docModuleEditor = this.docModulesEditor![index2];
                
                if (docModuleEditor.docplateModule.uid == docModule.uidParent)
                {
                    docModuleEditorParent = docModuleEditor;
                    break;
                }
            }

            if (!docModuleEditorParent)
            {
                let docModuleParent: TDocplateModule | undefined;

                for (let index2 = 0; index2 < this.docplateEditing!.docplateData.docplateModules.length; index2++) {
                    const docModulePossibleParent = this.docplateEditing!.docplateData.docplateModules[index2];
                    
                    if (docModulePossibleParent.uid == docModule.uidParent)
                    {
                        docModuleParent = docModulePossibleParent;
                        break;
                    }
                }
    
                if (docModuleParent)
                {
                    docModuleEditorParent = await this.createAndAddDocModuleEditor(docModuleParent);
                }
            }
        }

        const docModuleEditor : DocplateModuleEditor = new DocplateModuleEditor(docModule, docModuleEditorParent);
        this.docModulesEditor!.push(docModuleEditor);
        this.docModulesEditorSubject.next(this.docModulesEditor);
        return docModuleEditor;
    }

    public removeDocModuleEditor(docModuleEditorToDelete: DocplateModuleEditor)
    {
        for (let i1 = 0; i1 < this.docModulesEditor!.length; i1++) 
        {
            const docModuleEditor = this.docModulesEditor![i1];
            
            if (docModuleEditor == docModuleEditorToDelete)
            {
                let docModulesEditorToRemove: DocplateModuleEditor[] = [];
                docModulesEditorToRemove.push(docModuleEditor);

                const docModulesEditorChildren: DocplateModuleEditor[] = this.getDocModulesWithParent(docModuleEditor);
                docModulesEditorToRemove = docModulesEditorToRemove.concat(docModulesEditorChildren);

                for (let i2 = 0; i2 < docModulesEditorToRemove.length; i2++) {
                    const element = docModulesEditorToRemove[i2];
                    
                    const indexDocModuleToDelete = this.docplateEditing!.docplateData.docplateModules.indexOf(element.docplateModule);
                    this.docplateEditing!.docplateData.docplateModules.splice(indexDocModuleToDelete, 1);
                    
                    const indexDocModuleEditorToDelete = this.docModulesEditor!.indexOf(element);
                    this.docModulesEditor!.splice(indexDocModuleEditorToDelete, 1);

                    if (element == this.docModuleEditorCurrent)
                    {
                        this.docModuleEditorCurrent = undefined;
                        this.docModuleEditorCurrentSubject.next(undefined);
                    }
                }

                this.docModulesEditorSubject.next(this.docModulesEditor);
                break;
            }
        }
    }

    public registerDocModuleComponentEditing(docModuleComponent: DocModuleComponentBase)
    {
        this.docModuleComponentsEditing.push(docModuleComponent);
        this.docModuleComponentRegisteredSubject.next(docModuleComponent);
    }

    public applyDocplateChanges()
    {
        if (this.docplateEditing)
        {
            for (let index = 0; index < this.docModulesEditor!.length; index++) {
                if (this.docModulesEditor![index].docModuleComponent == undefined)
                {
                    continue;
                }

                this.docModulesEditor![index].docModuleComponent!.applyChanges();
                this.docModulesEditor![index].isNewlyAdded = false;
            }

            let docModulesEditorToDelete: DocplateModuleEditor[] = [];
            let isDeletedEditor = false;
            let isDeletedEditorShowing = false;

            for (let index = 0; index < this.docModulesEditor!.length; index++) {
                const element = this.docModulesEditor![index];
                
                if (element.isSetToDelete)
                {
                    docModulesEditorToDelete.push(element);
                }
            }

            for (let index = 0; index < docModulesEditorToDelete.length; index++) {
                const docModuleToDelete = docModulesEditorToDelete[index];
                this.removeDocModuleEditor(docModuleToDelete);
                isDeletedEditor = true;

                for (let i2 = 0; i2 < this.docModulesEditorShowing.length; i2++) {
                    const docModuleShowing = this.docModulesEditorShowing[i2];
                    
                    if (docModuleShowing == docModuleToDelete)
                    {
                        this.docModulesEditorShowing.splice(i2, 1);
                        isDeletedEditorShowing = true;
                        break;
                    }
                }
            }

            if (isDeletedEditor)
            {
                this.docModulesEditorSubject.next(this.docModulesEditor);
            }

            if (isDeletedEditorShowing)
            {
                this.docModulesEditorShowingSubject.next(this.docModulesEditorShowing);
            }

            console.log('hier:');
            console.log(this.docplateEditing.docplateData.docplateModules);
        }
    }

    public saveDocplateChanges(): Observable<TDocplate | undefined>
    {
        if (this.docplateEditing)
        {
            const docplateUpdate: TDocplateUpdate = 
            {
                idDocplate: this.docplateEditing.id, 
                name: this.docplateEditing.name, 
                docplateModules: this.docplateEditing.docplateData.docplateModules
            };

            return this.update(docplateUpdate).pipe(map((result) => {
                if (result == undefined)
                {
                    console.log("Error saving docplate");
                }
                else
                {
                    console.log("result:");
                    console.log(result);
                    this.isDocplateUnsavedChanges = false;
                    this.isDocplateUnsavedChangesSubject.next(this.isDocplateUnsavedChanges);
                    this.docplateEditingEditedSubject.next(this.docplateEditing!);
                    this.docplateEditingSavedSubject.next(this.docplateEditing!);
                    this.docplateEditing = result;
                }

                return result;
            }));

            this.update(docplateUpdate).subscribe((result: TDocplate | undefined) => {
                if (result == undefined)
                {
                    console.log("Error saving docplate");
                }
                else
                {
                    console.log("result:");
                    console.log(result);
                    this.isDocplateUnsavedChanges = false;
                    this.isDocplateUnsavedChangesSubject.next(this.isDocplateUnsavedChanges);
                    this.docplateEditingEditedSubject.next(this.docplateEditing!);
                    this.docplateEditingSavedSubject.next(this.docplateEditing!);
                    //this.docplateEditing = result;
                }
            });
        }

        return new Observable(() => {
            return undefined;
        });
    }

    public emitEdited()
    {
        this.isDocplateUnsavedChanges = true;
        this.isDocplateUnsavedChangesSubject.next(this.isDocplateUnsavedChanges);
        this.docplateEditingEditedSubject.next(this.docplateEditing!);
    }

    public emitDocModulesEditor()
    {
        this.docModulesEditorSubject.next(this.docModulesEditor!);
    }

    public setDocModuleCurrent(uidDocModule: number | undefined)
    {
        if (this.getIsUnappliedChanges())
        {
            this.globalModalService.openModal({ title: 'Niet toegepaste wijzigingen', text: 'Één of meerdere modules hebben niet toegepaste wijzigingen. Pas de wijzigingen toe of annuleer ze.', modalType: "info" });
            return;
        }

        if (uidDocModule != undefined)
        {
            this.docModuleEditorCurrent = this.getDocModuleFromDocplateEditing(uidDocModule);
        }
        else
        {
            this.docModuleEditorCurrent = undefined;
        }

        this.docModuleEditorCurrentSubject.next(this.docModuleEditorCurrent);
    }

    public getDocModulesWithDirectParent(docModuleEditor: DocplateModuleEditor | undefined) : DocplateModuleEditor[]
    {
        const docModulesWithParent: DocplateModuleEditor[] = [];
  
        for (let index = 0; index < this.docModulesEditor!.length; index++) 
        {
            const element = this.docModulesEditor![index];
            
            if (element.docplateModuleEditorParent == docModuleEditor)
            {
                docModulesWithParent.push(element);
            }
        }

        return docModulesWithParent;
    }

    public getDocModulesWithParent(docModuleEditor: DocplateModuleEditor | undefined) : DocplateModuleEditor[]
    {
        const docModulesWithParent: DocplateModuleEditor[] = [];

        for (let index = 0; index < this.docModulesEditor!.length; index++) {
            const element = this.docModulesEditor![index];
            
            if (element == docModuleEditor)
            {
                continue;
            }

            let docModuleEditorCurrent: DocplateModuleEditor | undefined = element.docplateModuleEditorParent;

            while (docModuleEditorCurrent)
            {
                if (docModuleEditorCurrent == docModuleEditor)
                {
                    docModulesWithParent.push(docModuleEditorCurrent);
                    break;
                }

                docModuleEditorCurrent = docModuleEditorCurrent.docplateModuleEditorParent;
            }
        }

        return docModulesWithParent;
    }

    public getDocModuleFromDocplateEditing(uidDocModule: number | undefined): DocplateModuleEditor | undefined
    {
        if (uidDocModule == undefined)
        {
            return undefined;
        }

        for (let index = 0; index < this.docModulesEditor!.length; index++) 
        {
            const element = this.docModulesEditor![index];
            
            if (element.docplateModule.uid == uidDocModule)
            {
                return element;
            }
        }

        return undefined;
    }

    public async createPreview(docplate: TDocplate)
    {
        const result: Blob | undefined = await this.generatorService.getBlobPdf({ docplate: docplate });
        this.previewCurrent = result;
        this.previewCurrentSubject.next(this.previewCurrent);
    }

    public getDocplatePreview() : TDocplate
    {
        const docplate: TDocplate = structuredClone(this.docplateEditing!);
        const docModulesMarkedDeleted: TDocplateModule[] = [];
        const docModulesToRemove: TDocplateModule[] = [];

        for (let i1 = 0; i1 < docplate.docplateData.docplateModules.length; i1++) 
        {
            const docModule = docplate.docplateData.docplateModules[i1];
            const docModuleEditor = this.getDocModuleEditorByDocModuleUid(docModule.uid);

            if (docModuleEditor)
            {
                if (docModuleEditor.isSetToDelete)
                {
                    docModulesMarkedDeleted.push(docModule)
                    docModulesToRemove.push(docModule);
                }
            }
        }

        for (let i = 0; i < docModulesToRemove.length; i++) {
            const element = docModulesToRemove[i];
            const indexOfDocModule = docplate.docplateData.docplateModules.indexOf(element);
            docplate.docplateData.docplateModules.splice(indexOfDocModule, 1);
        }

        return docplate;
    }

    public getDocModuleEditorByDocModule(docModule: TDocplateModule) : DocplateModuleEditor | undefined
    {
        for (let i = 0; i < this.docModulesEditor!.length; i++) 
        {
            const docModuleEditor = this.docModulesEditor![i];

            if (docModuleEditor.docplateModule == docModule)
            {
                return docModuleEditor;
            }
        }

        return undefined;
    }

    public getDocModuleEditorByDocModuleUid(docModuleUid: number) : DocplateModuleEditor | undefined
    {
        for (let i = 0; i < this.docModulesEditor!.length; i++) 
        {
            const docModuleEditor = this.docModulesEditor![i];

            if (docModuleEditor.docplateModule.uid == docModuleUid)
            {
                return docModuleEditor;
            }
        }

        return undefined;
    }

    public getDocModuleEditorCurrent() : DocplateModuleEditor | undefined
    {
        return this.docModuleEditorCurrent;
    }

    public addDocModuleEditorShowing(docModuleEditor: DocplateModuleEditor)
    {
        this.docModulesEditorShowing.push(docModuleEditor);
        this.docModulesEditorShowingSubject.next(this.docModulesEditorShowing);
    }

    public removeDocModuleEditorShowing(docModuleEditor: DocplateModuleEditor)
    {
        const indexOfModule = this.docModulesEditorShowing.indexOf(docModuleEditor);

        if (indexOfModule == -1)
        {
            return;
        }

        this.docModulesEditorShowing.splice(indexOfModule, 1);

        this.docModulesEditorShowingSubject.next(this.docModulesEditorShowing);
    }

    public emitRevisionAdded(revision: TDocplateRevision)
    {
        this.docplateEditingRevisionAddedSubject.next(revision);
    }

    public getDocModulesEditorShowing() : DocplateModuleEditor[]
    {
        return this.docModulesEditorShowing;
    }

    public getIsUnappliedChanges()
    {
        for (let index = 0; index < this.docModulesEditorShowing.length; index++) {
            const element = this.docModulesEditorShowing[index];
            
            if (element.docModuleComponent?.isUnappliedChanges)
            {
                return true;
            }
        }

        return false;
    }

    public getIsEdited()
    {
        // if (this.isDocplateUnsavedChanges)
        // {
        //     return true;
        // }

        for (let index = 0; index < this.docModulesEditor!.length; index++) {
            const element = this.docModulesEditor![index];
            
            if (element.docModuleComponent?.isEdited)
            {
                return true;
            }
        }

        return false;
    }

    public getIsUnsavedChanges()
    {
        return this.isDocplateUnsavedChanges;
    }

    public createDocplate(docplateCreate: TDocplateCreate): Observable<TDocplate>
    {
        return from(this.repo.create(docplateCreate));
    }

    public createDocplateBasedOnTemplate(docplateCreate: TDocplateCreateBasedOnTemplate) : Observable<TDocplate>
    {
        return from(this.repo.createBasedOnTemplate(docplateCreate));
    }

    public deleteDocplate(idDocplate: string) : Observable<boolean>
    {
        return from (this.repo.delete(idDocplate));
    }

    public createDocplateRevision(revisionCreate: TDocplateRevisionCreate)
    {
        return from(this.repo.createRevision(revisionCreate)).pipe(map((result) => {
            this.docplateEditing?.revisions.push(result);
            return result;
        }));
    }

    public updateDocplateRevision(revisionUpdate: TDocplateRevisionUpdate)
    {
        return from(this.repo.updateRevision(revisionUpdate));
    }

    public deleteDocplateRevision(revisionDelete: TDocplateRevisionDelete)
    {
        return from(this.repo.deleteRevision(revisionDelete));
    }

    public getAllDocplatesContainingRequirement(requirement: TRequirement): Observable<TDocplate[]>
    {
        return from(this.repo.getAllContainingRequirement(requirement));
    }

    public getAllRequirementsInDocplate(docplate: TDocplate): Observable<TRequirement[]>
    {
        return from(this.repo.getRequirementsInDocplate(docplate));
    }
}