import { MongooseConnection } from "src/mongooseConnection/mongooseConnection";
import { DtoModuleCreate, Module, DtoModuleUpdate, DtoModuleDelete } from "../../../../documentor-core/documentor-core";
import { IModuleService } from "./imodule.service";
import { ConflictException, Inject, Logger, NotFoundException } from "@nestjs/common";

export class ModuleServiceMongo implements IModuleService
{
    constructor(@Inject()private conn: MongooseConnection){}

    async create(moduleCreate: DtoModuleCreate): Promise<Module | undefined> {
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

        return await this.get(moduleNew._id);
    }

    async getAll(): Promise<Module[]> {
        const result = await this.conn.schemas.modelModule.find().exec();
        return result as Module[];
    }

    async get(id: string): Promise<Module | undefined> {
        const result = await this.conn.schemas.modelModule.findOne({ _id: id }).exec();

        if (!result)
        {
            return undefined;
        }

        return result as Module;
    }

    async update(moduleUpdate: DtoModuleUpdate): Promise<Module | undefined> {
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
    
    delete(moduleDelete: DtoModuleDelete): Promise<boolean> {
        throw new ConflictException("Not allowed to delete");
    }
}