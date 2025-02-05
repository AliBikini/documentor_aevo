import { Injectable } from "@nestjs/common";
import mongoose from "mongoose";
import { Template, TemplateModule } from "../../../../documentor-core/documentor-core";
import { Module as ModuleNestjs } from "@nestjs/common";
import { Module } from "../../../../documentor-core/documentor-core";

@Injectable()
export class Schemas
{
    schemaTemplate: mongoose.Schema<Template> | null = null;
    modelTemplate: mongoose.Model<Template> | null = null;

    schemaModule: mongoose.Schema<Module> | null = null;
    modelModule: mongoose.Model<Module> | null = null;

    constructor()
    {
        this.createSchemas();
    }

    private createSchemas() 
    {
        this.schemaTemplate = new mongoose.Schema({
            name: {type: String, required: true, validate: [this.validateTemplateName, 'Please enter a valid template name']},
            modules: [{ type: mongoose.Schema.Types.ObjectId, ref: "Module" }]
        })

        this.modelTemplate = mongoose.model<Template>("Template", this.schemaTemplate);

        this.schemaModule = new mongoose.Schema({
            name: {type: String, required: true, validate: [this.validateModuleName, 'Please enter a valid module name']},
            description: {type: String, required: true, validate: [this.validateModuleDescription, 'Please enter a valid module description']},
            uid: {type: String, required: true, validate: [this.validateModuleUid, 'Please enter a valid module uid']},
        })

        this.modelModule = mongoose.model<Module>("Module", this.schemaModule);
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