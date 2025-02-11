import { ConflictException, Inject, InternalServerErrorException, Logger, NotFoundException } from "@nestjs/common";
import { DtoTemplateDocRevisionCreate, DtoTemplateDocRevisionUpdate, TemplateDocRevision } from "../../../../documentor-core/documentor-core";
import { MongooseConnection } from "src/mongooseConnection/mongooseConnection";
import { ITemplateDocRevisionService } from "./itemplate.doc.revision.service";
import { RevisionType } from "../../../../documentor-core/domain/entities/enums";
import mongoose from "mongoose";

export class TemplateDocRevisionServiceMongo implements ITemplateDocRevisionService
{
    constructor(@Inject()private conn: MongooseConnection)
    {

    }

    async getAll(): Promise<TemplateDocRevision[]> {
        const result = await this.conn.schemas.modelTemplateDocRevision.find().populate('templateDoc').exec();
        const resultRevisions : TemplateDocRevision[] = [];

        result.forEach(element => {
            const revisionType: RevisionType = RevisionType[element.revisionType];
            resultRevisions.push(new TemplateDocRevision(element.id, element.code, element.description, revisionType, element.templateDoc));
        });

        return resultRevisions;
    }

    async get(id: string): Promise<TemplateDocRevision | undefined> 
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
        
        let result = await this.conn.schemas.modelTemplateDocRevision.findOne({ _id: id }).populate('templateDoc').exec();

        if (!result)
        {
            throw new NotFoundException('Could not find revision with id: ' + id);
        }

        const revisionType: RevisionType = RevisionType[result.revisionType];
        const resultRevision : TemplateDocRevision = new TemplateDocRevision(result.id, result.code, result.description, revisionType, result.templateDoc);

        return resultRevision;
    }

    async create(revisionCreate: DtoTemplateDocRevisionCreate): Promise<TemplateDocRevision | undefined> 
    {
        const revisionNew = new this.conn.schemas.modelTemplateDocRevision({
            code: revisionCreate.code,
            description: revisionCreate.description,
            revisionType: revisionCreate.revisionType,
            templateDoc: revisionCreate.templateDoc
        })

        try
        {
            const result = await this.conn.schemas.modelTemplateDocRevision.create({
                code: revisionCreate.code,
                description: revisionCreate.description,
                revisionType: revisionCreate.revisionType,
                templateDoc: revisionCreate.templateDoc
            });

            const resultCreated = await this.get(result.id);
            return await this.get(result.id);;
        }
        catch(error:any)
        {
            Logger.error(error.message);
            throw new ConflictException("Error with creating new revision");
        }
    }

    update(id: string, revisionUpdate: DtoTemplateDocRevisionUpdate): Promise<TemplateDocRevision | undefined> {
        throw new Error("Method not implemented.");
    }
    delete(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
}