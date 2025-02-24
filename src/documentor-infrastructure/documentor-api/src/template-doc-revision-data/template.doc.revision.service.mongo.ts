import { ConflictException, Inject, InternalServerErrorException, Logger, NotFoundException } from "@nestjs/common";
import { TTemplateDocRevisionCreate, TTemplateDocRevisionUpdate, TTemplateDocRevision, TTemplateDoc } from "../../../../documentor-core/documentor-core";
import { MongooseConnection } from "src/mongooseConnection/mongooseConnection";
import { ITemplateDocRevisionService } from "./itemplate.doc.revision.service";
import { RevisionType } from "../../../../documentor-core/domain/entities/enums";
import mongoose from "mongoose";
import { ITemplateDocService } from "src/template-doc-data/itemplate.doc.service";

export class TemplateDocRevisionServiceMongo implements ITemplateDocRevisionService
{
    constructor(@Inject()private conn: MongooseConnection, @Inject('ITemplateDocService')private templateDocService: ITemplateDocService)
    {

    }

    async getAll(): Promise<TTemplateDocRevision[]> {
        const result = await this.conn.schemas.modelTemplateDocRevision.find().exec();
        const resultRevisions : TTemplateDocRevision[] = [];

        for (const templateDocRevision of result)
        {
            const templateDoc: TTemplateDoc = await this.templateDocService.get(templateDocRevision.idTemplateDoc.toString());
            const revisionType: RevisionType = RevisionType[templateDocRevision.revisionType];
            resultRevisions.push({ id: templateDocRevision.id, revisionType: revisionType, code: templateDocRevision.code, description: templateDocRevision.description, templateDoc: templateDoc});
        }

        return resultRevisions;
    }

    async get(id: string): Promise<TTemplateDocRevision | undefined> 
    {
        try
        {
            const objectId = new mongoose.Types.ObjectId(id);
        }
        catch (e)
        {
            Logger.warn('Id is not a valid ObjectId: ' + id);
            throw new NotFoundException('Could not find revision with id: ' + id);
        }
        
        let result = await this.conn.schemas.modelTemplateDocRevision.findOne({ _id: id }).exec();

        if (!result)
        {
            throw new NotFoundException('Could not find revision with id: ' + id);
        }

        const templateDoc: TTemplateDoc = await this.templateDocService.get(result.idTemplateDoc.toString());
        const revisionType: RevisionType = RevisionType[result.revisionType];
        const resultRevision : TTemplateDocRevision = { id: result.id, code: result.code, description: result.description, templateDoc: templateDoc, revisionType: revisionType};

        return resultRevision;
    }

    async create(revisionCreate: TTemplateDocRevisionCreate): Promise<TTemplateDocRevision | undefined> 
    {
        try
        {
            const resultNew = await this.conn.schemas.modelTemplateDocRevision.create({
                ...revisionCreate
            });

            return await this.get(resultNew.id);;
        }
        catch(error:any)
        {
            Logger.error(error.message);
            throw new ConflictException("Error with creating new revision");
        }
    }

    update(id: string, revisionUpdate: TTemplateDocRevisionUpdate): Promise<TTemplateDocRevision | undefined> {
        throw new Error("Method not implemented.");
    }
    delete(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
}