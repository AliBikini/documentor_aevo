import { MongooseConnection } from "src/mongooseConnection/mongooseConnection";
import { TModule, TModuleCreate, TModuleUpdate } from "../../../../documentor-core/documentor-core";
import { IModuleService } from "./imodule.service";
import { ConflictException, Inject, Logger, NotFoundException } from "@nestjs/common";

export class ModuleServiceMongo implements IModuleService
{
    constructor(@Inject()private conn: MongooseConnection){}

    async create(moduleCreate: TModuleCreate): Promise<TModule | undefined> {
        const moduleNew = new this.conn.schemas.modelModule!({
            ...moduleCreate
        })

        try
        {
            let result = await moduleNew.save();
        }
        catch(error:any)
        {
            Logger.warn(error.message);
            throw new ConflictException("Could not create module");
        }

        return await this.get(moduleNew.id);
    }

    async getAll(): Promise<TModule[]> {
        const result = await this.conn.schemas.modelModule.find().exec();
        const resultTyped: TModule[] = [];
        Logger.debug("Tadaa");
        Logger.debug(this.conn.deserializer);

        result.forEach(element => {
            resultTyped.push(this.conn.deserializer.getModule(element));
        });

        return resultTyped;
    }

    async get(id: string): Promise<TModule | undefined> {
        const result = await this.conn.schemas.modelModule.findOne({ _id: id }).exec();

        if (!result)
        {
            return undefined;
        }

        return { id: result.id, description: result.description, name: result.name, uid: result.uid };
    }

    async update(moduleUpdate: TModuleUpdate): Promise<TModule | undefined> {
        const moduleToUpdate = await this.conn.schemas.modelModule.findOne({ _id: moduleUpdate.idModule }).exec();

        if (!moduleToUpdate)
        {
            throw new NotFoundException(`Module with id ${moduleUpdate.idModule} not found`);
        }

        try
        {
            await this.conn.schemas.modelModule.updateOne({_id : moduleUpdate.idModule}, {
                name: moduleUpdate.name,
                description: moduleUpdate.description,
                uid: moduleUpdate.uid
            })

            return await this.get(moduleUpdate.idModule);
        }
        catch(e)
        {
            throw new ConflictException(e._message);
        }
    }
    
    delete(id: string): Promise<boolean> {
        throw new ConflictException("Not allowed to delete");
    }
}