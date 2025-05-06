import { Injectable } from "@nestjs/common";
import mongoose, { Schema } from "mongoose";
import * as schemaInterfaces from "./schema.interfaces";
import { RevisionType } from "../../../../documentor-core/domain/entities/enums";
import { TDocplate, TDocplateModule, TModule, TModuleDataValue, TTemplate } from "../../../../documentor-core/documentor-core";
import { TModuleData, TModuleTemplateData } from "../../../../documentor-core/domain/entities/module-data";
import { TDocplateData, TDocplateMetaData, TDocplateRevision } from "../../../../documentor-core/domain/entities/docplate";
import { ISchemaDocplate, ISchemaDocplateData, ISchemaDocplateMetaData, ISchemaDocplateModule, ISchemaDocplateRevision, ISchemaModule, ISchemaModuleData, ISchemaModuleDataValue, ISchemaModuleTemplateData, ISchemaTemplate } from "./schema.interfaces";
import { ObjectId } from "mongodb";

@Injectable()
export class Schemas
{
    schemaTemplate: mongoose.Schema<ISchemaTemplate> | null = null;
    modelTemplate: mongoose.Model<ISchemaTemplate> | null = null;

    schemaDocplateModule: mongoose.Schema<ISchemaDocplateModule> | null = null;
    schemaModuleDataValue: mongoose.Schema<ISchemaModuleDataValue> | null = null;
    schemaModuleData: mongoose.Schema<ISchemaModuleData> | null = null;
    schemaModuleTemplateData: mongoose.Schema<ISchemaModuleTemplateData> | null = null;

    schemaModule: mongoose.Schema<ISchemaModule> | null = null;
    modelModule: mongoose.Model<ISchemaModule> | null = null;

    schemaDocplate: mongoose.Schema<ISchemaDocplate> | null = null;
    modelDocplate: mongoose.Model<ISchemaDocplate> | null = null;

    schemaDocplateData: mongoose.Schema<ISchemaDocplateData> | null = null;
    schemaDocplateMetaData: mongoose.Schema<ISchemaDocplateMetaData> | null = null;
    schemaDocModuleValue: mongoose.Schema<ISchemaModuleDataValue> | null = null;
    schemaDocplateRevision: mongoose.Schema<ISchemaDocplateRevision> | null = null;

    constructor()
    {
        this.createSchemas();
    }

    private createSchemas() 
    {
        this.schemaModuleDataValue = new mongoose.Schema({
            key: {type: String, required: true},
            value: Schema.Types.Mixed
        }, 
        {
            _id: false
        });

        this.schemaModuleData = new mongoose.Schema({
            values: [this.schemaModuleDataValue]
        })

        this.schemaModuleTemplateData = new mongoose.Schema({
            bindId: { type: String, required: false },
            isDeletable: {type: Boolean, required: true},
            isEditable: {type: Boolean, required: true},
            isMovable: {type: Boolean, required: true},
        },
        {
            _id: false
        });

        this.schemaDocplateModule = new mongoose.Schema({
            uid: { type: Number },
            uidParent: { type: Number },
            idModule: { type: Schema.Types.ObjectId },
            position: { type: Number, required: true },
            moduleData: { type: this.schemaModuleData, required: false },
            moduleTemplateData: { type: this.schemaModuleTemplateData, required: false },
        }, 
        {
            //_id: false
        });

        //this.schemaDocplateModule.add({ parent: { type: this.schemaDocplateModule } })

        this.schemaTemplate = new mongoose.Schema({
            name: {type: String, required: true, validate: [this.validateTemplateName, 'Please enter a valid template name']},
            docplateModules: [this.schemaDocplateModule]
        });

        this.modelTemplate = mongoose.model("Template", this.schemaTemplate);

        this.schemaModule = new mongoose.Schema({
            name: {type: String, required: true, validate: [this.validateModuleName, 'Please enter a valid module name']},
            description: {type: String, required: true, validate: [this.validateModuleDescription, 'Please enter a valid module description']},
            uid: {type: String, required: true, unique: true, validate: [this.validateModuleUid, 'Please enter a valid module uid']},
        }, {
            virtuals: {
                id: {
                    get() { return this._id.toString(); }
                }
            }
        });

        this.modelModule = mongoose.model("Module", this.schemaModule);

        this.schemaDocModuleValue = new mongoose.Schema({
            key: {type: String, required: true},
            value: Schema.Types.Mixed
        }, 
        {
            _id: false
        });

        this.schemaDocplateMetaData = new mongoose.Schema({
            title: { type: String }
        },
        {
            _id: false
        });

        this.schemaDocplateData = new mongoose.Schema({
            docplateModules: [this.schemaDocplateModule],
            metaData: { type: this.schemaDocplateMetaData, required: true }
        },
        {
            _id: false
        });

        this.schemaDocplateRevision = new mongoose.Schema({
            code: {type: String, required: true, validate: [this.validateRevisionCode, 'Please enter a valid revision code']},
            description: {type: String, validate: [this.validateRevisionDescription, 'Please enter a valid revision description']},
            revisionType: {type: Number, enum: RevisionType, required: true},
            docplateData: {type: this.schemaDocplateData}
        });

        this.schemaDocplate = new mongoose.Schema({
            idProject: { type: String, required: true },
            idTemplate: { type: Schema.Types.ObjectId, required: true },
            name: {type: String, required: true, validate: [this.validateDocplateName, 'Please enter a valid name']},
            revisions: [this.schemaDocplateRevision],
            docplateData: { type: this.schemaDocplateData },
        });

        this.modelDocplate = mongoose.model("Docplate", this.schemaDocplate);
    }

    public validateRevisionDescription(description: string)
    {
        return true;
    }

    public validateRevisionCode(code: string)
    {
        return true;
    }

    public validateDocplateName(name: string): boolean
    {
        return true;
    }

    public validateProjectDescription(name: string): boolean
    {
        return true;
    }

    public validateRequirementTitle(name: string): boolean
    {
        return true;
    }

    public validateRequirementCode(code: string): boolean
    {
        return true;
    }

    public validateEmployer(employer:string): boolean
    {
        return true;
    }

    public validateProjectName(name:string): boolean
    {
        return true;
    }

    public validateTemplateName(name: string): boolean
    {
        return true;
    }

    public validateModuleName(name: string): boolean
    {
        return true;
    }

    public validateModuleDescription(desc: string): boolean
    {
        return true;
    }

    public validateModuleUid(uid: string): boolean
    {
        return true;
    }

    public validateEmail(email: string): boolean
    {
        const regexp = new RegExp(
            '^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+.[a-zA-Z0-9-.]+$'
          );

        return regexp.test(email)
    }

    public validPassword(password: string): boolean
    {
        const regexp = new RegExp('^[a-zA-Z]([a-zA-Z0-9]){2,14}');
        return regexp.test(password);
    }
}