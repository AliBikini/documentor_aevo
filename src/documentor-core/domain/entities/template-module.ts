import { Module } from "./module"

export class TemplateModule
{
    module!: Module;
    isEssential: boolean = true;
    isEditable: boolean = true;

    constructor (module: Module, isEssential: boolean, isEditable: boolean)
    {
        this.module = module;
        this.isEssential = isEssential;
        this.isEditable = isEditable;
    }
}