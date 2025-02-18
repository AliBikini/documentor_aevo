import { ConflictException, Inject, Logger, NotFoundException } from "@nestjs/common";
import { DtoTemplateDocCreate, DtoTemplateDocUpdate, TemplateDoc } from "../../../../documentor-core/documentor-core";
import { MongooseConnection } from "src/mongooseConnection/mongooseConnection";
import { ITemplateDocService } from "./itemplate.doc.service";
import mongoose from "mongoose";

export class TemplateDocServiceMongo implements ITemplateDocService
{
    constructor(@Inject()private conn: MongooseConnection)
    {

    }

    async getAll(): Promise<TemplateDoc[]> {
        const result = await this.conn.schemas.modelTemplateDoc.find().populate(['docModules.module']).exec();
        const resultTemplateDocs : TemplateDoc[] = [];

        result.forEach(element => {
            resultTemplateDocs.push(new TemplateDoc(element.id, element.idProject, element.template, element.name, element.docModules));
        });

        return resultTemplateDocs;
    }

    async get(id: string): Promise<TemplateDoc | undefined> {
        try
        {
            const objectId = new mongoose.Types.ObjectId(id);
        }
        catch (e)
        {
            Logger.warn('Id is not a valid ObjectId: ' + id);
            throw new NotFoundException('Could not find templatedoc with id: ' + id);
        }
        
        const result = await this.conn.schemas.modelTemplateDoc.findOne({ _id: id }).populate(['docModules.module']).exec();

        if (!result)
        {
            throw new NotFoundException('Could not find templatedoc with id: ' + id);
        }
        
        const resultTemplateDoc = new TemplateDoc(result.id, result.idProject, result.template, result.name, result.docModules);
        return resultTemplateDoc;
    }

    async create(templateDocCreate: DtoTemplateDocCreate): Promise<TemplateDoc | undefined> 
    {
        const templateDocNew = new this.conn.schemas.modelTemplateDoc!({
            ...templateDocCreate
        })

        try
        {
            await templateDocNew.save();
        }
        catch(error:any)
        {
            throw new ConflictException(error._message, error.message);
        }

        return templateDocNew.populate(["docModules"]);
    }

    async update(id: string, templateDocUpdate: DtoTemplateDocUpdate): Promise<TemplateDoc | undefined> {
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