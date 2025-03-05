import { ConflictException, Inject, Logger, NotFoundException } from "@nestjs/common";
import { TDocplateModule, TTemplate, TTemplateCreate, TTemplateUpdate } from "../../../../documentor-core/documentor-core";
import { ITemplateService } from "./itemplate.service";
import { MongooseConnection } from "src/mongooseConnection/mongooseConnection";
import mongoose from "mongoose";
import { ISchemaDocplate, ISchemaTemplate } from "src/mongooseConnection/schema.interfaces";

export class TemplateServiceMongo implements ITemplateService
{
    constructor(@Inject()private conn: MongooseConnection)
    {

    }

    async getAll(): Promise<TTemplate[]> 
    {
        const result = await this.conn.schemas.modelTemplate.find().exec();
        const templatesTyped: TTemplate[] = [];

        result.forEach(element => {
            templatesTyped.push(this.conn.deserializer.getTemplate(element));
        });

        return templatesTyped;
    }

    async get(id: string): Promise<TTemplate | undefined> 
    {
        const result = await this.conn.schemas.modelTemplate.findOne({ _id: id }).exec();

        if (!result)
        {
            return undefined;
        }

        return this.conn.deserializer.getTemplate(result);
    }

    // private getTemplateTyped(templateDocument: mongoose.Document<unknown, {}, ISchemaTemplate> & ISchemaTemplate) : TTemplate
    // {
    //     const docplateModulesTyped: TDocplateModule[] = [];

    //     templateDocument.docplateModules.forEach(element => {
    //         docplateModulesTyped.push({
    //             idModule: element.idModule.toString(),
    //             children: element.children,
    //             indexPosition: element.indexPosition,
    //             moduleData: element.moduleData,
    //             moduleTemplateData: element.moduleTemplateData
    //         })
    //     });

    //     return {
    //         id: templateDocument.id,
    //         name: templateDocument.name,
    //         docplateModules: docplateModulesTyped
    //     }
    // }

    async create(templateCreate: TTemplateCreate): Promise<TTemplate | undefined> 
    {
        Logger.debug(templateCreate.docplateModules);

        const templateNew = new this.conn.schemas.modelTemplate!({
            ...templateCreate
        })

        try
        {
            await templateNew.save();
            return await this.get(templateNew.id);
        }
        catch(error:any)
        {
            throw new ConflictException(error._message, error.message);
        }
    }

    async update(id: string, templateUpdate: TTemplateUpdate): Promise<TTemplate | undefined> {
        const templateToUpdate = await this.get(id);

        if (!templateToUpdate)
        {
            throw new NotFoundException();
        }

        try
        {
            await this.conn.schemas.modelTemplate.updateOne({ _id : templateToUpdate.id }, {
                name: templateUpdate.name,
                templateModules: templateUpdate.docplateModules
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