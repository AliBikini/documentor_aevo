import { forwardRef, Inject, Injectable, Logger } from "@nestjs/common";
import { TDocplate, TDocplateModule, TDtoModuleUidList } from "../../../../documentor-core/documentor-core";
import { GeneratorModule } from "./generator-modules/generator.module";
import { GeneratorModuleAlinea } from "./generator-modules/generator.module.alinea";
import { GeneratorModuleCover } from "./generator-modules/generator.module.cover";
import { GeneratorModuleImage } from "./generator-modules/generator.module.image";
import { GeneratorModuleParagraph } from "./generator-modules/generator.module.paragraph";
import { GeneratorModuleTOC } from "./generator-modules/generator.module.toc";
import { GeneratorModuleTable } from "./generator-modules/generator.module.table";
import { GeneratorModuleDesignChoices } from "./generator-modules/generator.module.design.choices";
import { InjectorService } from "src/injector/injector.service";
import { HtmlToGeneratorModuleService } from "./html.to.generator.module.service";
import { GeneratorModuleReqIndex } from "./generator-modules/generator.module.req.index";
import { GeneratorService } from "./generator.service";
import { IRequirementService } from "src/requirement-data/irequirement.service";

@Injectable()
export class GeneratorModuleFactoryService
{
    constructor(@Inject()private htmlToGeneratorModuleService: HtmlToGeneratorModuleService, @Inject()private injectorService: InjectorService, @Inject(forwardRef(() => GeneratorService))private generatorService: GeneratorService, @Inject('IRequirementService')private requirementService: IRequirementService)
    {

    }

    createGeneratorModule(docplateModule: TDocplateModule, docplate: TDocplate) : GeneratorModule
    {
        let generatorModule: GeneratorModule;

        switch (docplateModule.uidModule)
        {
            case 'paragraph':
                generatorModule = new GeneratorModuleParagraph(docplateModule, docplate, this.injectorService); 
                break;
            case 'alinea':
                generatorModule = new GeneratorModuleAlinea(docplateModule, docplate, this.htmlToGeneratorModuleService); 
                break;
            case 'image':
                generatorModule = new GeneratorModuleImage(docplateModule, docplate, this.injectorService); 
                break;
            case 'toc':
                generatorModule = new GeneratorModuleTOC(docplateModule, docplate); 
                break;
            case 'cover':
                generatorModule = new GeneratorModuleCover(docplateModule, docplate); 
                break;
            case 'table':
                generatorModule = new GeneratorModuleTable(docplateModule, docplate, this.injectorService, this.htmlToGeneratorModuleService); 
                break;
            case 'designChoices':
                generatorModule = new GeneratorModuleDesignChoices(docplateModule, docplate, this.htmlToGeneratorModuleService); 
                break;
            case 'reqIndex':
                generatorModule = new GeneratorModuleReqIndex(docplateModule, docplate, this.generatorService, this.requirementService); 
                break;
        }

        return generatorModule;
    }
}