import { ConflictException, Inject, Logger, NotFoundException } from "@nestjs/common";
import { Template, TTemplate, TTemplateCreate, TTemplateUpdate } from "../../../../documentor-core/documentor-core";
import { ITemplateService } from "./itemplate.service";
import { MongooseConnection } from "src/mongooseConnection/mongooseConnection";

export class TemplateServiceMongo implements ITemplateService
{
    constructor(@Inject()private conn: MongooseConnection)
    {

    }

    async getAll(): Promise<TTemplate[]> 
    {
        const result = await this.conn.schemas.modelTemplate.find().exec();
        const resultTyped: TTemplate[] = [];

        result.forEach(element => {
            resultTyped.push({ id: element.id, name: element.name, templateModules: element.templateModules })
        });

        return resultTyped;
    }

    async get(id: string): Promise<TTemplate | undefined> 
    {
        const result = await this.conn.schemas.modelTemplate.findOne({ _id: id }).exec();

        if (!result)
        {
            return undefined;
        }

        return { id: result.id, name: result.name, templateModules: result.templateModules };
    }

    async create(templateCreate: TTemplateCreate): Promise<TTemplate | undefined> 
    {
        Logger.debug(templateCreate.templateModules);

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
                templateModules: templateUpdate.templateModules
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