import { ConflictException, Inject, Logger, NotFoundException } from "@nestjs/common";
import { Template, DtoTemplateCreate, DtoTemplateUpdate } from "../../../../documentor-core/documentor-core";
import { ITemplateService } from "./itemplate.service";
import { MongooseConnection } from "src/mongooseConnection/mongooseConnection";

export class TemplateServiceMongo implements ITemplateService
{
    constructor(@Inject()private conn: MongooseConnection)
    {

    }

    async getAll(): Promise<Template[]> {
        const result = await this.conn.schemas.modelTemplate.find().exec();
        const resultTemplates : Template[] = [];

        result.forEach(element => {
            resultTemplates.push(new Template(element.id, element.name, element.templateModules));
        });

        return resultTemplates;
    }

    async get(id: string): Promise<Template | undefined> {
        const result = await this.conn.schemas.modelTemplate.findOne({ _id: id }).exec();

        if (!result)
        {
            return undefined;
        }

        const resultTemplate = new Template(result.id, result.name, result.templateModules);
        return resultTemplate;
    }

    async create(templateCreate: DtoTemplateCreate): Promise<Template | undefined> 
    {
        Logger.debug(templateCreate.templateModules);

        const templateNew = new this.conn.schemas.modelTemplate!({
            ...templateCreate
        })

        try
        {
            await templateNew.save();
        }
        catch(error:any)
        {
            throw new ConflictException(error._message, error.message);
        }

        return templateNew.populate(["templateModules"]);
    }

    async update(id: string, templateUpdate: DtoTemplateUpdate): Promise<Template | undefined> {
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