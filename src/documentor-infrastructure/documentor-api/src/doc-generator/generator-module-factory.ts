import { TemplateDocModule } from "../../../../documentor-core/documentor-core";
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

    createGeneratorModule(templateDocModule: TemplateDocModule) : GeneratorModule
    {
        let module: GeneratorModule;

        switch (templateDocModule.module._id)
        {
            case '0':
                module = new GeneratorModuleParagraph(templateDocModule); 
                break;
            case '1':
                module = new GeneratorModuleAlinea(templateDocModule); 
                break;
            case '2':
                module = new GeneratorModuleImage(templateDocModule); 
                break;
            case '3':
                module = new GeneratorModuleTOC(templateDocModule); 
                break;
            case '4':
                module = new GeneratorModuleCover(templateDocModule); 
                break;
        }

        return module;
    }
}