import { Injectable, Logger } from "@nestjs/common";
import mongoose, { Model } from "mongoose";
import { ConfigService } from "@nestjs/config";
import { Schemas } from "./schemas";
import { MongoSchemaToCoreDeserializer } from "./mongo.schema.to.core.deserializer";

@Injectable()
export class MongooseConnection
{
    private connString: string | undefined;
    private db: mongoose.mongo.Db | null = null;
    private _schemas: Schemas;
    private _deserializer: MongoSchemaToCoreDeserializer;

    constructor(private configService: ConfigService, _schemas: Schemas)
    {
        this._schemas = _schemas;
        this._deserializer = new MongoSchemaToCoreDeserializer(this);
        this.connString = this.configService.get("DOCUMENTOR_MONGO_CONNSTRING");
        this.connectToDb();
    }

    private async connectToDb()
    {
        if (this.connString == undefined)
        {
            Logger.error("Couldn't find mongo connstring in environment!")
            return;
        }

        await mongoose.connect(this.connString);
        Logger.log("Mongo connection status: " + mongoose.connection.readyState);
        this.db = mongoose.connection.db;
        Logger.debug("Mongo connection db: " + this.db.databaseName);
    }

    public get schemas() : Schemas {
        return this._schemas;
    }

    public get deserializer() : MongoSchemaToCoreDeserializer {
        return this._deserializer;
    }
}