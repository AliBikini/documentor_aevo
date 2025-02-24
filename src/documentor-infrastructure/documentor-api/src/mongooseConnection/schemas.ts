import { Injectable } from "@nestjs/common";
import mongoose, { Schema } from "mongoose";
import * as schemaInterfaces from "./schema.interfaces";
import { TTemplateDoc } from "../../../../documentor-core/documentor-core";

@Injectable()
export class Schemas
{
    schemaTemplate: mongoose.Schema<schemaInterfaces.ISchemaTemplate> | null = null;
    modelTemplate: mongoose.Model<schemaInterfaces.ISchemaTemplate> | null = null;

    schemaTemplateModule: mongoose.Schema<schemaInterfaces.ISchemaTemplateModule> | null = null;
    modelTemplateModule: mongoose.Model<schemaInterfaces.ISchemaTemplateModule> | null = null;

    schemaModule: mongoose.Schema<schemaInterfaces.ISchemaModule> | null = null;
    modelModule: mongoose.Model<schemaInterfaces.ISchemaModule> | null = null;

    schemaTemplateDoc: mongoose.Schema<TTemplateDoc> | null = null;
    modelTemplateDoc: mongoose.Model<TTemplateDoc> | null = null;

    schemaTemplateDocModule: mongoose.Schema<schemaInterfaces.ISchemaTemplateDocModule> | null = null;
    modelTemplateDocModule: mongoose.Model<schemaInterfaces.ISchemaTemplateDocModule> | null = null;

    schemaDocModuleValue: mongoose.Schema<schemaInterfaces.ISchemaDocModuleValue> | null = null;
    modelDocModuleValue: mongoose.Model<schemaInterfaces.ISchemaDocModuleValue> | null = null;

    schemaTemplateDocRevision: mongoose.Schema<schemaInterfaces.ISchemaTemplateDocRevision> | null = null;
    modelTemplateDocRevision: mongoose.Model<schemaInterfaces.ISchemaTemplateDocRevision> | null = null;

    constructor()
    {
        this.createSchemas();
    }

    private createSchemas() 
    {
        this.schemaTemplateModule = new mongoose.Schema({
            module: { type: mongoose.Schema.Types.ObjectId, ref: "Module", required: true },
            isEssential: {type: Boolean, required: true},
            isEditable: {type: Boolean, required: true},
        });

        this.modelTemplateModule = mongoose.model("TemplateModule", this.schemaTemplateModule)
        
        this.schemaTemplate = new mongoose.Schema({
            name: {type: String, required: true, validate: [this.validateTemplateName, 'Please enter a valid template name']},
            templateModules: [this.schemaTemplateModule]
        });

        this.modelTemplate = mongoose.model("Template", this.schemaTemplate);

        this.schemaModule = new mongoose.Schema({
            name: {type: String, required: true, validate: [this.validateModuleName, 'Please enter a valid module name']},
            description: {type: String, required: true, validate: [this.validateModuleDescription, 'Please enter a valid module description']},
            uid: {type: String, required: true, unique: true, validate: [this.validateModuleUid, 'Please enter a valid module uid']},
        });

        this.modelModule = mongoose.model("Module", this.schemaModule);

        // this.schemaProject = new mongoose.Schema({
        //     name: {type: String, required: true, validate: [this.validateProjectName, 'Please enter a valid project name']},
        //     employer: {type: String, required: true, validate: [this.validateProjectName, 'Please enter a valid employer']},
        //     requirements: [{ type: mongoose.Schema.Types.ObjectId, ref: "Requirement" }],
        // });

        // this.modelProject = mongoose.model<Project>("Project", this.schemaProject);

        // this.schemaRequirement = new mongoose.Schema({
        //     //project: {type: mongoose.Schema.Types.ObjectId, ref: "Project", required: true, validate: [this.validateProjectName, 'Please enter a valid employer']},
        //     //requirementParent: {type: mongoose.Schema.Types.ObjectId, ref: "Requirement", required: false},
        //     code: {type: String, required: true, validate: [this.validateRequirementCode, 'Please enter a valid requirement code']},
        //     title: {type: String, required: true, validate: [this.validateRequirementTitle, 'Please enter a valid requirement title']},
        //     description: {type: String, required: false, validate: [this.validateProjectDescription, 'Please enter a valid requirement description']},
        // });

        // this.modelRequirement = mongoose.model<Requirement>("Requirement", this.schemaRequirement);

        this.schemaDocModuleValue = new mongoose.Schema({
            key: {type: String, required: true},
            value: Schema.Types.Mixed
        });

        this.modelDocModuleValue = mongoose.model("DocModuleValue", this.schemaDocModuleValue)

        this.schemaTemplateDocModule = new mongoose.Schema({
            module: { type: mongoose.Schema.Types.ObjectId, ref: "Module", required: true },
            values: [this.schemaDocModuleValue]
        });

        this.modelTemplateDocModule = mongoose.model("TemplateDocModule", this.schemaTemplateDocModule);

        this.schemaTemplateDoc = new mongoose.Schema({
            idProject: { type: String, required: true },
            template: { type: mongoose.Schema.Types.ObjectId, ref: "Template", required: true },
            name: {type: String, required: true, validate: [this.validateTemplateDocName, 'Please enter a valid name']},
            docModules: [this.schemaTemplateDocModule],
        });

        this.modelTemplateDoc = mongoose.model("TemplateDoc", this.schemaTemplateDoc);

        this.schemaTemplateDocRevision = new mongoose.Schema({
            code: {type: String, required: true, validate: [this.validateRevisionCode, 'Please enter a valid revision code']},
            description: {type: String, validate: [this.validateRevisionDescription, 'Please enter a valid revision description']},
            revisionType: {type: Number, required: true},
            templateDoc: { type: mongoose.Schema.Types.ObjectId, ref: "TemplateDoc", required: true },
        });

        this.modelTemplateDocRevision = mongoose.model("TemplateDocRevision", this.schemaTemplateDocRevision);
    }

    public validateRevisionDescription(description: string)
    {
        return true;
    }

    public validateRevisionCode(code: string)
    {
        return true;
    }

    public validateTemplateDocName(name: string): boolean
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