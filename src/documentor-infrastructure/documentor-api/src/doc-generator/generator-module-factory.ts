import { Logger } from "@nestjs/common";
import { DocplateModule, TModule, TDocplate, TDocplateModule } from "../../../../documentor-core/documentor-core";
import { GeneratorModule } from "./generator-modules/generator.module";
import { GeneratorModuleAlinea } from "./generator-modules/generator.module.alinea";
import { GeneratorModuleCover } from "./generator-modules/generator.module.cover";
import { GeneratorModuleImage } from "./generator-modules/generator.module.image";
import { GeneratorModuleParagraph } from "./generator-modules/generator.module.paragraph";
import { GeneratorModuleTOC } from "./generator-modules/generator.module.toc";
import { GeneratorModuleTable } from "./generator-modules/generator.module.table";
import { GeneratorModuleDesignChoices } from "./generator-modules/generator.module.design.choices";
import { TextInjectionService } from "./text-injection/text.injection.service";

export class GeneratorModuleFactory
{
    constructor(private textInjectionService: TextInjectionService)
    {

    }

    createGeneratorModule(docplateModule: TDocplateModule, docplate: TDocplate, module: TModule) : GeneratorModule
    {
        let generatorModule: GeneratorModule;

        switch (module.uid)
        {
            case 'paragraph':
                generatorModule = new GeneratorModuleParagraph(docplateModule, docplate); 
                break;
            case 'alinea':
                generatorModule = new GeneratorModuleAlinea(docplateModule, docplate, this.textInjectionService); 
                break;
            case 'image':
                generatorModule = new GeneratorModuleImage(docplateModule, docplate); 
                break;
            case 'toc':
                generatorModule = new GeneratorModuleTOC(docplateModule, docplate); 
                break;
            case 'cover':
                generatorModule = new GeneratorModuleCover(docplateModule, docplate); 
                break;
            case 'table':
                generatorModule = new GeneratorModuleTable(docplateModule, docplate); 
                break;
            case 'designChoices':
                generatorModule = new GeneratorModuleDesignChoices(docplateModule, docplate); 
                break;
        }

        return generatorModule;
    }
}