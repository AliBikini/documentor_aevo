import { ConflictException, Inject, Logger, NotFoundException } from "@nestjs/common";
import { TDocplateCreate, TDocplateUpdate, TDocplate, TModuleDataValue, TDocplateModule, TModule, TTemplate, TDocplateCreateBasedOnTemplate, TDocplateRevisionCreate, TDocplateRevision } from "../../../../documentor-core/documentor-core";
import { MongooseConnection } from "src/mongooseConnection/mongooseConnection";
import { IDocplateService } from "./idocplate.service";
import mongoose from "mongoose";
import { ITemplateService } from "src/template-data/itemplate.service";
import { ISchemaDocplate } from "src/mongooseConnection/schema.interfaces";
import { TDocplateData } from "../../../../documentor-core/domain/entities/docplate";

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

        const docplateData: TDocplateData = this.conn.deserializer.getDocplateData(docplateResult.docplateData);
        docplateResult.revisions.push({ id: new mongoose.Types.ObjectId(), code: data.code, description: data.description, revisionType: data.revisionType, docplateData: docplateResult.docplateData });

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