import { RevisionType } from "./enums";
import { TemplateDoc, TTemplateDoc } from "./template-doc";

export class TemplateDocRevision implements TTemplateDocRevision
{
    private _id: string = "";
    private _code: string;
    private _templateDoc: TemplateDoc;
    private _description: string;
    private _revisionType: RevisionType;

    constructor(id: string, code: string, description: string, revisionType: RevisionType, templateDoc: TemplateDoc)
    {
        this._id = id;
        this._code = code;
        this._description = description;
        this._revisionType = revisionType;
        this._templateDoc = templateDoc;
    }

    public get id (): string{
        return this._id;
    }
    
    public get code () : string {
        return this._code;
    }
    public set code (v : string) {
        this._code = v;
    }

    public get description () : string {
        return this._description;
    }
    public set description (v : string) {
        this._description = v;
    }

    public get revisionType () : RevisionType {
        return this._revisionType;
    }
    public set revisionType (v : RevisionType) {
        this._revisionType = v;
    }
    
    public get templateDoc () : TemplateDoc {
        return this._templateDoc;
    }
    public set templateDoc (v : TemplateDoc) {
        this._templateDoc = v;
    } 
}

export type TTemplateDocRevision = 
{
    id: string;
    code: string;
    templateDoc: TTemplateDoc;
    description: string;
    revisionType: RevisionType;
}

export type TTemplateDocRevisionCreate = 
{
    code: string;
    description: string;
    revisionType: RevisionType;
    templateDoc: TTemplateDoc;
}

export type TTemplateDocRevisionUpdate = 
{
    code: string;
    description: string;
}