import { ConflictException, Inject, Logger, NotFoundException } from "@nestjs/common";
import { TTemplateDocCreate, TTemplateDocUpdate, TTemplateDoc, TDocModuleValue, TTemplateDocModule, TModule, TTemplate } from "../../../../documentor-core/documentor-core";
import { MongooseConnection } from "src/mongooseConnection/mongooseConnection";
import { ITemplateDocService } from "./itemplate.doc.service";
import mongoose from "mongoose";
import { ITemplateService } from "src/template-data/itemplate.service";

export class TemplateDocServiceMongo implements ITemplateDocService
{
    constructor(@Inject()private conn: MongooseConnection, @Inject('ITemplateService')private templateService: ITemplateService)
    {

    }

    async getAll(): Promise<TTemplateDoc[]> {
        const result = await this.conn.schemas.modelTemplateDoc.find().exec();
        
        const resultTyped: TTemplateDoc[] = [];

        for (const templateDoc of result)
        {
            const templateTyped: TTemplate = await this.templateService.get(templateDoc.idTemplate.toString());
            resultTyped.push({ id: templateDoc.id, docModules: templateDoc.docModules, idProject: templateDoc.idProject, name: templateDoc.name, template: templateTyped });
        }
        
        return resultTyped;
    }

    async get(id: string): Promise<TTemplateDoc | undefined> {
        try
        {
            const objectId = new mongoose.Types.ObjectId(id);
        }
        catch (e)
        {
            Logger.warn('Id is not a valid ObjectId: ' + id);
            throw new NotFoundException('Could not find templatedoc with id: ' + id);
        }
        
        const result = await this.conn.schemas.modelTemplateDoc.findOne({ _id: id }).exec();

        if (!result)
        {
            throw new NotFoundException('Could not find templatedoc with id: ' + id);
        }

        const templateTyped: TTemplate = await this.templateService.get(result.idTemplate.toString());

        return {
            id: result.id,
            docModules: result.docModules,
            idProject: result.idProject,
            name: result.name,
            template: templateTyped
        }
    }

    async create(templateDocCreate: TTemplateDocCreate): Promise<TTemplateDoc | undefined> 
    {
        const templateDocNew = new this.conn.schemas.modelTemplateDoc!({
            ...templateDocCreate
        })

        try
        {
            await templateDocNew.save();
            return await this.get(templateDocNew.id);
        }
        catch(error:any)
        {
            throw new ConflictException(error._message, error.message);
        }
    }

    async update(id: string, templateDocUpdate: TTemplateDocUpdate): Promise<TTemplateDoc | undefined> {
        const templateDocToUpdate = await this.get(id);

        if (!templateDocToUpdate)
        {
            throw new NotFoundException();
        }

        try
        {
            await this.conn.schemas.modelTemplate.updateOne({ _id : templateDocToUpdate.id }, {
                name: templateDocUpdate.name,
                docModules: templateDocUpdate.docModules
            })

            return await this.get(id);
        }
        catch (error)
        {
            throw new ConflictException(error._message);
        }
    }
    
    delete(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
}