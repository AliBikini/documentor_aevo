import { ConflictException, Inject, Logger, NotFoundException } from "@nestjs/common";
import { DtoTemplateDocCreate, DtoTemplateDocDelete, DtoTemplateDocUpdate, TemplateDoc } from "../../../../documentor-core/documentor-core";
import { MongooseConnection } from "src/mongooseConnection/mongooseConnection";
import { ITemplateDocService } from "./itemplate.doc.service";

export class TemplateDocServiceMongo implements ITemplateDocService
{
    constructor(@Inject()private conn: MongooseConnection)
    {

    }

    async getAll(): Promise<TemplateDoc[]> {
        const result = await this.conn.schemas.modelTemplateDoc.find().exec();
        return result as TemplateDoc[];
    }

    async get(id: string): Promise<TemplateDoc | undefined> {
        const result = await this.conn.schemas.modelTemplateDoc.findOne({ _id: id }).exec();

        if (!result)
        {
            return undefined;
        }

        return result as TemplateDoc;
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

    async update(templateDocUpdate: DtoTemplateDocUpdate): Promise<TemplateDoc | undefined> {
        const templateDocToUpdate = await this.get(templateDocUpdate.idTemplateDoc);

        if (!templateDocToUpdate)
        {
            throw new NotFoundException();
        }

        try
        {
            await this.conn.schemas.modelTemplate.updateOne({ _id : templateDocToUpdate._id }, {
                name: templateDocUpdate.name,
                docModules: templateDocUpdate.docModules
            })

            return await this.get(templateDocUpdate.idTemplateDoc);
        }
        catch (error)
        {
            throw new ConflictException(error._message);
        }
    }
    
    delete(templateDelete: DtoTemplateDocDelete): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
    
}