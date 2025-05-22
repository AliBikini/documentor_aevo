import { Injectable } from "@angular/core";
import { IRepositoryRequirement, TRequirement, TRequirementCreate, TRequirementUpdate } from "../../../../../documentor-core/documentor-core";
import { DependencyMappingService } from "../dependency.mapping.service";
import { RepositoryRequirementApi } from "../../../../../documentor-infrastructure/documentor-infrastructure";
import { Observable, Subject, from, map } from "rxjs";
import { TRequirementHierarchy } from "./req-hierarchy";
import { environment } from "../../environments/environment";

@Injectable({providedIn: 'root'})
export class RequirementService
{
    private repoReq: IRepositoryRequirement;

    private reqsUpdatedSubject: Subject<void> = new Subject<void>;
    public reqsUpdated$: Observable<void> = this.reqsUpdatedSubject.asObservable();

    constructor()
    {
        const tokenLocalStorage = localStorage.getItem('token');
        this.repoReq = new RepositoryRequirementApi(environment.apiUrl, tokenLocalStorage);
    }

    public getAll(): Observable<TRequirement[]>
    {
        return from(this.repoReq.getAll());
    }

    public get(id: string): Observable<TRequirement | undefined>
    {
        return from(this.repoReq.get(id));
    }

    public getAllFromProject(idProject: string) : Observable<TRequirement[]>
    {
        return from(this.repoReq.getAllFromProject(idProject));
    }

    public getHierarchy(reqs: TRequirement[]) : TRequirementHierarchy[]
    {
        const hierarchy: TRequirementHierarchy[] = [];

        for (let index = 0; index < reqs.length; index++) {
            const req: TRequirement = reqs[index];

            if (req.requirementParent)
            {
                continue;
            }

            const reqChildren: TRequirementHierarchy[] = this.getReqHierarchyChildren(req, reqs);

            hierarchy.push({
                req: req,
                reqsChildren: reqChildren
            })
        }

        return hierarchy;
    }

    private getReqHierarchyChildren(req: TRequirement, reqs: TRequirement[]): TRequirementHierarchy[]
    {
        let reqsHierarchyChildren: TRequirementHierarchy[] = [];

        for (let index = 0; index < reqs.length; index++) 
        {
            const reqToCheck: TRequirement = reqs[index];

            if (reqToCheck.requirementParent?.id == req.id)
            {
                const reqsChildren = this.getReqHierarchyChildren(reqToCheck, reqs);

                reqsHierarchyChildren.push({
                    req: reqToCheck,
                    reqsChildren: reqsChildren
                });
            }
        }

        return reqsHierarchyChildren;
    }

    public create(reqCreate: TRequirementCreate): Observable<TRequirement | undefined>
    {
        return from(this.repoReq.create(reqCreate)).pipe(map((result) => { this.reqsUpdatedSubject.next(); return result }));
    }

    public update(reqUpdate: TRequirementUpdate): Observable<TRequirement | undefined>
    {
        return from(this.repoReq.update(reqUpdate)).pipe(map((result) => { this.reqsUpdatedSubject.next(); return result; }));
    }
}