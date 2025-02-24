import { Logger } from "@nestjs/common";
import { TemplateDoc, TemplateDocModule, TTemplateDoc, TTemplateDocModule } from "../../../../documentor-core/documentor-core";
import { GeneratorModule } from "./generator-modules/generator.module";
import { GeneratorModuleAlinea } from "./generator-modules/generator.module.alinea";
import { GeneratorModuleCover } from "./generator-modules/generator.module.cover";
import { GeneratorModuleImage } from "./generator-modules/generator.module.image";
import { GeneratorModuleParagraph } from "./generator-modules/generator.module.paragraph";
import { GeneratorModuleTOC } from "./generator-modules/generator.module.toc";

export class GeneratorModuleFactory
{
    constructor()
    {

    }

    createGeneratorModule(templateDocModule: TTemplateDocModule, templateDoc: TTemplateDoc) : GeneratorModule
    {
        Logger.debug(templateDocModule.module.uid);
        let module: GeneratorModule;

        switch (templateDocModule.module.uid)
        {
            case 'paragraph':
                module = new GeneratorModuleParagraph(templateDocModule, templateDoc); 
                break;
            case 'alinea':
                module = new GeneratorModuleAlinea(templateDocModule, templateDoc); 
                break;
            case 'image':
                module = new GeneratorModuleImage(templateDocModule, templateDoc); 
                break;
            case 'toc':
                module = new GeneratorModuleTOC(templateDocModule, templateDoc); 
                break;
            case 'cover':
                module = new GeneratorModuleCover(templateDocModule, templateDoc); 
                break;
        }

        return module;
    }
}