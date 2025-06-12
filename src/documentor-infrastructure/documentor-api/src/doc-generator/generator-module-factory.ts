import { Inject, Injectable } from '@nestjs/common';
import {
  TDocplateGenerate,
  TDocplateModule,
} from '../../../../documentor-core/documentor-core';
import { GeneratorModule } from './generator-modules/generator.module';
import { GeneratorModuleAlinea } from './generator-modules/generator.module.alinea';
import { GeneratorModuleCover } from './generator-modules/generator.module.cover';
import { GeneratorModuleImage } from './generator-modules/generator.module.image';
import { GeneratorModuleParagraph } from './generator-modules/generator.module.paragraph';
import { GeneratorModuleTOC } from './generator-modules/generator.module.toc';
import { GeneratorModuleTable } from './generator-modules/generator.module.table';
import { GeneratorModuleDesignChoices } from './generator-modules/generator.module.design.choices';
import { TextCommandoService } from '../text-commando/text.commando.service';
import { GeneratorModuleReqIndex } from './generator-modules/generator.module.req.index';
import { TextPreparerService } from './text-preparer/text.preparer.service';
import { GeneratorModuleRevisionTable } from './generator-modules/generator.module.revision.table';
import { GeneratorModulePageBreak } from './generator-modules/generator.module.page.break';
import { GeneratorJob } from './generator.job';

@Injectable()
export class GeneratorModuleFactory {
  constructor(
    @Inject()
    private textPreparerService: TextPreparerService,
    @Inject() private textCommandoService: TextCommandoService,
  ) {}

  createGeneratorModule(
    docplateModule: TDocplateModule,
    docplateGenerate: TDocplateGenerate,
    generatorJob: GeneratorJob,
  ): GeneratorModule {
    let generatorModule: GeneratorModule;

    switch (docplateModule.uidModule) {
      case 'paragraph':
        generatorModule = new GeneratorModuleParagraph(
          docplateModule,
          docplateGenerate,
          this.textCommandoService,
          this.textPreparerService,
        );
        break;
      case 'alinea':
        generatorModule = new GeneratorModuleAlinea(
          docplateModule,
          docplateGenerate,
          this.textCommandoService,
          this.textPreparerService,
        );
        break;
      case 'image':
        generatorModule = new GeneratorModuleImage(
          docplateModule,
          docplateGenerate,
          this.textCommandoService,
          this.textPreparerService,
        );
        break;
      case 'toc':
        generatorModule = new GeneratorModuleTOC(
          docplateModule,
          docplateGenerate,
          this.textCommandoService,
        );
        break;
      case 'cover':
        generatorModule = new GeneratorModuleCover(
          docplateModule,
          docplateGenerate,
          this.textCommandoService,
        );
        break;
      case 'table':
        generatorModule = new GeneratorModuleTable(
          docplateModule,
          docplateGenerate,
          this.textCommandoService,
          this.textPreparerService,
        );
        break;
      case 'designChoices':
        generatorModule = new GeneratorModuleDesignChoices(
          docplateModule,
          docplateGenerate,
          this.textCommandoService,
          this.textPreparerService,
        );
        break;
      case 'reqIndex':
        generatorModule = new GeneratorModuleReqIndex(
          docplateModule,
          docplateGenerate,
          this.textCommandoService,
          generatorJob,
        );
        break;
      case 'revisionTable':
        generatorModule = new GeneratorModuleRevisionTable(
          docplateModule,
          docplateGenerate,
          this.textCommandoService,
          this.textPreparerService,
        );
        break;
      case 'pageBreak':
        generatorModule = new GeneratorModulePageBreak(
          docplateModule,
          docplateGenerate,
          this.textCommandoService,
        );
        break;
    }

    return generatorModule;
  }
}
