import { ConflictException, Inject, Logger } from "@nestjs/common";
import { Template, DtoTemplateCreate, DtoTemplateUpdate, DtoTemplateDelete } from "../../../../documentor-core/documentor-core";
import { ITemplateService } from "./itemplate.service";
import { MongooseConnection } from "src/mongooseConnection/mongooseConnection";

export class TemplateServiceMongo implements ITemplateService
{
    constructor(@Inject()private conn: MongooseConnection)
    {

    }

    async getAll(): Promise<Template[]> {
        return await this.conn.schemas.modelTemplate.find().exec();
    }

    async get(id: string): Promise<Template | undefined> {
        return await this.conn.schemas.modelTemplate.findOne({ _id: id }).exec();
    }

    getByEmail(email: string): Promise<Template | undefined> {
        throw new Error("Method not implemented.");
    }

    async create(templateCreate: DtoTemplateCreate): Promise<Template | undefined> {
        Logger.debug(templateCreate.modules);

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

        return templateNew.populate(["modules"]);
    }

    update(templateUpdate: DtoTemplateUpdate): Promise<Template | undefined> {
        throw new Error("Method not implemented.");
    }
    
    delete(templateDelete: DtoTemplateDelete): Promise<boolean> {
        throw new Error("Method not implemented.");
    }
    
}