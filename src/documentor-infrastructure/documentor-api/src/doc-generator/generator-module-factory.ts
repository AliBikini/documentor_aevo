import { Logger } from "@nestjs/common";
import { TemplateDoc, TemplateDocModule, TModule, TTemplateDoc, TTemplateDocModule } from "../../../../documentor-core/documentor-core";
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

    createGeneratorModule(templateDocModule: TTemplateDocModule, templateDoc: TTemplateDoc, module: TModule) : GeneratorModule
    {
        let generatorModule: GeneratorModule;

        switch (module.uid)
        {
            case 'paragraph':
                generatorModule = new GeneratorModuleParagraph(templateDocModule, templateDoc); 
                break;
            case 'alinea':
                generatorModule = new GeneratorModuleAlinea(templateDocModule, templateDoc); 
                break;
            case 'image':
                generatorModule = new GeneratorModuleImage(templateDocModule, templateDoc); 
                break;
            case 'toc':
                generatorModule = new GeneratorModuleTOC(templateDocModule, templateDoc); 
                break;
            case 'cover':
                generatorModule = new GeneratorModuleCover(templateDocModule, templateDoc); 
                break;
        }

        return generatorModule;
    }
}