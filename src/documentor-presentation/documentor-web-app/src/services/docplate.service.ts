import { Injectable } from "@angular/core";
import { RepositoryDocplateApi } from "../../../../documentor-infrastructure/documentor-infrastructure";
import { IRepositoryDocplate, TDocplate, TDocplateModule, TDocplateUpdate, TModule } from "../../../../documentor-core/documentor-core";
import { from, Observable, Subscription } from "rxjs";
import { IDocModuleComponent } from "../doc-editor/doc-modules/idoc-module";
import { ModuleService } from "./module.service";
import { ApiHttpService } from "../../../../documentor-infrastructure/service-implementations/api/src/api.http.service";
import axios, { AxiosResponse } from "axios";
import { TDocplateData } from "../../../../documentor-core/domain/entities/docplate";

@Injectable({providedIn: 'root'})
export class DocplateService
{
    private docplateEditing: TDocplate | undefined;
    private docplateModulesSnapshots: TDocplateModule[][] = [];
    private docModuleComponentsEditing: IDocModuleComponent[];
    private repo: IRepositoryDocplate;

    constructor(private moduleService: ModuleService)
    {
        this.docplateEditing = undefined;
        this.docplateModulesSnapshots = [];
        this.docModuleComponentsEditing = [];
        const tokenLocalStorage = localStorage.getItem('token');
        this.repo = new RepositoryDocplateApi(tokenLocalStorage);
    }

    public getAll(): Observable<TDocplate[]>
    {
        return from(this.repo.getAll());
    }

    public get(idTemplateDoc: string): Observable<TDocplate>
    {
        return from(this.repo.get(idTemplateDoc));
    }

    public update(docplate: TDocplateUpdate): Observable<TDocplate | undefined>
    {
        return from(this.repo.update(docplate));
    }

    public setDocplateEditing(docplate: TDocplate | undefined)
    {
        console.log('setDocplate:');
        console.log(docplate);
        this.docplateEditing = docplate;
        this.docplateModulesSnapshots = [];
    }

    public getDocplateEditing(): TDocplate | undefined
    {
        return this.docplateEditing;
    }

    public addDocModuleComponentEditing(docModuleComponent: IDocModuleComponent)
    {
        this.docModuleComponentsEditing.push(docModuleComponent);
    }

    public addModuleToDocplateEditing(uidModule: string): Subscription
    {
        return this.moduleService.getAll().subscribe((result) => {
            let moduleFound: TModule | undefined = undefined;

            for (let index = 0; index < result.length; index++) {
                const module: TModule = result[index];
                
                if (module.uid == uidModule)
                {
                    moduleFound = module;
                    break;
                }
            }

            if (moduleFound)
            {
                this.docplateEditing?.docplateData.docplateModules.push(
                    {
                        idModule: moduleFound.id,
                        children: [],
                        indexPosition: 0,
                        moduleData: {
                            values: []
                        },
                        moduleTemplateData: undefined
                    }
                )
            }
        });
    }

    public saveDocplateEditing()
    {
        if (this.docplateEditing)
        {
            console.log(this.docModuleComponentsEditing.length);

            for (let index = 0; index < this.docModuleComponentsEditing.length; index++) {
                this.docModuleComponentsEditing[index].saveChanges();
            }

            const docplateUpdate: TDocplateUpdate = 
            {
              idDocplate: this.docplateEditing.id, 
              name: this.docplateEditing.name, 
              docplateModules: this.docplateEditing.docplateData.docplateModules
            };
      
            console.log('hier:');
            console.log(this.docplateEditing.docplateData.docplateModules);
      
            this.update(docplateUpdate).subscribe((result: TDocplate | undefined) => {
                if (result == undefined)
                {
                    console.log("Error saving docplate");
                }
                else
                {
                    console.log("result:");
                    console.log(result);
                    this.docplateEditing = result;
                }
        
                for (let index = 0; index < this.docModuleComponentsEditing.length; index++) 
                {
                    this.docModuleComponentsEditing[index].saveChanges();
                }
            });
        }
    }

    public saveSnapshotCurrent()
    {
        console.log("saveSnapshotcurrent");
        const duplicate: TDocplateModule[] = structuredClone(this.docplateEditing!.docplateData.docplateModules);
        this.docplateModulesSnapshots.push(duplicate);
    }

    public goBackOneSnapshot()
    {
        if (this.docplateEditing)
        {
            if (this.docplateModulesSnapshots.length > 0)
            {
                console.log("goBackOneSnapshot");
                const docplateModulesSnapshot: TDocplateModule[] = this.docplateModulesSnapshots[this.docplateModulesSnapshots.length - 1];

                console.log(structuredClone(this.docplateEditing!));
                console.log(structuredClone(this.docplateEditing!.docplateData.docplateModules));

                this.docplateEditing.docplateData.docplateModules = docplateModulesSnapshot;

                console.log(structuredClone(this.docplateEditing!));
                console.log(structuredClone(this.docplateEditing!.docplateData.docplateModules));

                this.docplateModulesSnapshots.pop();
            }
        }
    }

    public getSnapshots(): TDocplateModule[][]
    {
        return this.docplateModulesSnapshots;
    }
}