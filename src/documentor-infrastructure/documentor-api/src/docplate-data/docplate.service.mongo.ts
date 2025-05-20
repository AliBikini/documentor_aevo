import { ConflictException, Inject, Logger, NotFoundException } from "@nestjs/common";
import { TDocplateCreate, TDocplateUpdate, TDocplate, TDocplateModule, TTemplate, TDocplateCreateBasedOnTemplate, TDocplateRevisionCreate, TDocplateRevision } from "../../../../documentor-core/documentor-core";
import { MongooseConnection } from "src/mongooseConnection/mongooseConnection";
import { IDocplateService } from "./idocplate.service";
import mongoose from "mongoose";
import { ITemplateService } from "src/template-data/itemplate.service";
import { TDocplateData, TDocplateRevisionDelete, TDocplateRevisionUpdate } from "../../../../documentor-core/domain/entities/docplate";
import { ISchemaDocplateRevision } from "src/mongooseConnection/schema.interfaces";

export class DocplateServiceMongo implements IDocplateService
{
    constructor(@Inject()private conn: MongooseConnection, @Inject('ITemplateService')private templateService: ITemplateService)
    {}

    async revisionCreate(data: TDocplateRevisionCreate) : Promise<TDocplateRevision> {
        const docplateResult = await this.conn.schemas.modelDocplate.findOne({ _id: data.idDocplate }).exec();

        if (!docplateResult)
        {
            throw new NotFoundException('Could not find docplate with id: ' + data.idDocplate);
        }

        const docplate: TDocplate | undefined = await this.get(docplateResult.id);

        if (docplate == undefined)
        {
            throw new NotFoundException('Could not find docplate with id: ' + data.idDocplate);
        }

        const date: Date = new Date();
        const index = this.getIndexRevisionHighest(docplate) + 1;

        docplateResult.revisions.push({ id: new mongoose.Types.ObjectId(), code: data.code, description: data.description, revisionType: data.revisionType, docplateData: docplateResult.docplateData, date: date, index: index, isSystemRevision: false, isIncluded: data.isIncluded });

        try
        {
            await docplateResult.save();
            const revisionNew = docplateResult.revisions[docplateResult.revisions.length - 1];
            const revisionNewTyped : TDocplateRevision = this.conn.deserializer.getDocplateRevision(revisionNew);
            return revisionNewTyped;
        }
        catch(error)
        {
            Logger.error(error.message);
            throw new ConflictException('Error while saving revision');
        }
    }

    async revisionUpdate(data: TDocplateRevisionUpdate) : Promise<TDocplateRevision> {
        const docplateResult = await this.conn.schemas.modelDocplate.findOne({ _id: data.idDocplate }).exec();

        if (!docplateResult)
        {
            Logger.warn('Could not find docplate with id: ' + data.idDocplate);
            throw new NotFoundException('Could not find docplate with id: ' + data.idDocplate);
        }

        const docplate: TDocplate | undefined = await this.get(docplateResult.id);

        if (docplate == undefined)
        {
            Logger.warn('Could not find docplate with id: ' + data.idDocplate);
            throw new NotFoundException('Could not find docplate with id: ' + data.idDocplate);
        }

        // const date: Date = new Date();
        // const index = this.getIndexHighest(docplate) + 1;

        let revisionToUpdate: ISchemaDocplateRevision | undefined;

        for (let index = 0; index < docplateResult.revisions.length; index++) 
        {
            const revision = docplateResult.revisions[index];
            
            if (revision.id.toString() == data.idRevision)
            {
                revisionToUpdate = revision;
                break;
            }
        }

        if (revisionToUpdate == undefined)
        {
            Logger.warn('Could not find revision with id: ' + data.idRevision);
            throw new NotFoundException('Could not find revision with id: ' + data.idRevision);
        }

        revisionToUpdate.code = data.code;
        revisionToUpdate.description = data.description;
        revisionToUpdate.revisionType = data.revisionType;
        revisionToUpdate.isIncluded = data.isIncluded;

        try
        {
            await docplateResult.save();
            const revisionUpdated : TDocplateRevision = this.conn.deserializer.getDocplateRevision(revisionToUpdate);
            return revisionUpdated;
        }
        catch(error)
        {
            Logger.error(error.message);
            throw new ConflictException('Error while updating revision');
        }
    }

    async revisionDelete(data: TDocplateRevisionDelete): Promise<boolean> {
        const docplate = await this.get(data.idDocplate);

        if (!docplate)
        {
            Logger.error('Could not find docplate at which to delete revision, id: ' + data.idDocplate);
            throw new NotFoundException('Could not find docplate at which to delete revision');
        }

        const docplateSchemaResult = await this.conn.schemas.modelDocplate.findOne({_id: data.idDocplate});

        if (!docplateSchemaResult)
        {
            Logger.error('Could not find docplate at which to delete revision, id: ' + data.idDocplate);
            throw new NotFoundException('Could not find docplate at which to delete revision');
        }

        let revisionToDelete: ISchemaDocplateRevision | undefined;

        for (let index = 0; index < docplateSchemaResult.revisions.length; index++) 
        {
            const revision = docplateSchemaResult.revisions[index];
            
            if (revision.id.toString() == data.idRevision)
            {
                revisionToDelete = revision;
            }
        }

        if (revisionToDelete == undefined)
        {
            Logger.error('Could not find revision to delete, id: ' + data.idRevision);
            throw new NotFoundException('Could not find revision to delete');
        }

        try
        {
            const indexOfRevisionToDelete = docplateSchemaResult.revisions.indexOf(revisionToDelete);
            const deletedResult = docplateSchemaResult.revisions.splice(indexOfRevisionToDelete, 1);
            await docplateSchemaResult.save();

            if (deletedResult.length == 1)
            {
                return true;
            }
    
            return false;
        }
        catch(err)
        {
            Logger.error('Revision delete error: ');
            Logger.error(err);
            throw new ConflictException();
        }
    }

    private getIndexRevisionHighest(docplate: TDocplate): number
    {
        let indexHighest: number = 0;

        for (let index = 0; index < docplate.revisions.length; index++) 
        {
            const revision = docplate.revisions[index];
            
            if (revision.index > indexHighest)
            {
                indexHighest = revision.index;
            }
        }

        return indexHighest;
    }

    async createBasedOnTemplate(data: TDocplateCreateBasedOnTemplate): Promise<TDocplate | undefined> {
        const template: TTemplate = await this.templateService.get(data.idTemplate);
    
        if (template == undefined)
        {
            Logger.error(`Could not find Template with id ${data.idTemplate} to create Docplate out of`);
            throw new NotFoundException(`Could not find Template with id ${data.idTemplate} to create Docplate out of`)
        }

        Logger.debug(template);
        
        const docplateCreate : TDocplateCreate = {
            docplateData: {
                docplateModules: template.docplateModules,
                metaData: data.metaData
            },
            idTemplate: template.id,
            idProject: data.idProject,
            name: data.name,
        }

        return await this.create(docplateCreate);
    }

    async getAll(): Promise<TDocplate[]> {
        const result = await this.conn.schemas.modelDocplate.find().exec();
        const docplatesTyped: TDocplate[] = [];

        for (const docplateDocument of result)
        {
            docplatesTyped.push(this.conn.deserializer.getDocplate(docplateDocument));
        }
        
        return docplatesTyped;
    }

    async get(id: string): Promise<TDocplate | undefined> {
        try
        {
            const objectId = new mongoose.Types.ObjectId(id);
        }
        catch (e)
        {
            Logger.warn('Id is not a valid ObjectId: ' + id);
            throw new NotFoundException('Could not find docplate with id: ' + id);
        }
        
        const result = await this.conn.schemas.modelDocplate.findOne({ _id: id }).exec();

        if (!result)
        {
            throw new NotFoundException('Could not find docplate with id: ' + id);
        }

        const docplateTyped : TDocplate = this.conn.deserializer.getDocplate(result);
        return docplateTyped;
    }

    async create(data: TDocplateCreate): Promise<TDocplate | undefined> 
    {
        this.removeUndefinedDocplateModules(data.docplateData.docplateModules);

        const docplateNew = new this.conn.schemas.modelDocplate!({
            ...data,
            revisions: [],
        })

        try
        {
            await docplateNew.save();
            Logger.debug('saved');
            return await this.get(docplateNew.id);
        }
        catch(error:any)
        {
            Logger.error('Create docplate error: ');
            Logger.error(error);
            throw new ConflictException(error._message, error.message);
        }
    }

    async update(id: string, data: TDocplateUpdate): Promise<TDocplate | undefined> {
        const docplateToUpdate = await this.get(id);

        if (!docplateToUpdate)
        {
            throw new NotFoundException();
        }

        docplateToUpdate.docplateData.docplateModules = data.docplateModules;
        Logger.debug(docplateToUpdate.docplateData.docplateModules);
        this.removeUndefinedDocplateModules(docplateToUpdate.docplateData.docplateModules);

        try
        {
            await this.conn.schemas.modelDocplate.updateOne({ _id : docplateToUpdate.id }, {
                name: data.name,
                docplateData: docplateToUpdate.docplateData
            });

            return await this.get(id);
        }
        catch (error)
        {
            Logger.error(error);
            throw new ConflictException(error._message);
        }
    }
    
    async delete(id: string): Promise<boolean> {
        const docplateToDelete = await this.get(id);

        if (!docplateToDelete)
        {
            Logger.error('Could not find docplate to delete');
            throw new NotFoundException();
        }

        try
        {
            const result = await this.conn.schemas.modelDocplate.deleteOne({_id : id}).exec();

            if (result.deletedCount == 1)
            {
                return true;
            }
    
            return false;
        }
        catch(err)
        {
            Logger.error('Docplate delete error: ');
            Logger.error(err);
            throw new ConflictException();
        }
    }

    private removeUndefinedDocplateModules(docplateModules: TDocplateModule[])
    {
        for (let index = 0; index < docplateModules.length; index++) {
            const docplatModule = docplateModules[index];
            
            if (!docplatModule)
            {
                docplateModules.splice(index, 1);
            }
        }
    }
}